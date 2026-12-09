import { createContext, useContext, useState, ReactNode, useEffect, useMemo, useCallback } from "react";
import type { User as SupabaseUser } from "@supabase/supabase-js";
import { supabase } from "../../lib/supabase";

export type UserTier = "free" | "premium";

export interface User {
  id: string;
  name: string;
  email: string;
  tier: UserTier;
  avatar?: string;
  joinedDate: string;
  country: string;
  savedArticles: number;
  readingStreak: number;
}
interface AuthContextType {
  user: User | null;
  isSignedIn: boolean;
  isLoading: boolean;
  signIn: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  signUp: (
    email: string,
    password: string,
    metadata?: Record<string, unknown>
  ) => Promise<{ success: boolean; error?: string; needsEmailConfirmation?: boolean }>;
  signInWithGoogle: () => Promise<{ success: boolean; error?: string }>;
  /** Error that Google/Supabase sent back in the URL after the redirect. */
  authError: string;
  clearAuthError: () => void;
  signOut: () => Promise<void>;
  upgradeToPremoium: () => void;
  refreshTier: () => Promise<void>;
  resetPassword: (
    email: string
  ) => Promise<{ success: boolean; error?: string }>;
}

const AuthContext = createContext<AuthContextType | null>(null);

{/*const MOCK_USERS: Record<string, User & { password: string }> = {
  "demo@thepridetime.com": {
    id: "usr_001",
    name: "Alex Morgan",
    email: "demo@thepridetime.com",
    password: "demo123",
    tier: "premium",
    joinedDate: "January 2025",
    country: "United States",
    savedArticles: 47,
    readingStreak: 23,
  },
  "free@thepridetime.com": {
    id: "usr_002",
    name: "Jordan Lee",
    email: "free@thepridetime.com",
    password: "free123",
    tier: "free",
    joinedDate: "March 2026",
    country: "United Kingdom",
    savedArticles: 5,
    readingStreak: 3,
  },
};*/}

/* One place that turns a Supabase user (email/password OR Google) into the
   app's User. Google puts the name in full_name/name and the photo in
   avatar_url/picture. */
function toUser(u: SupabaseUser): User {
  const meta = u.user_metadata ?? {};

  return {
    id: u.id,
    name: meta.full_name || meta.name || u.email?.split("@")[0] || "User",
    email: u.email || "",
    tier: "free",
    avatar: meta.avatar_url || meta.picture || undefined,
    joinedDate: "",
    country: meta.country || "",
    savedArticles: 0,
    readingStreak: 0,
  };
}

/* Reads the subscriptions table and decides free vs premium.
   Premium = at least one row with status 'active' and an end_date in the future. */
async function fetchTier(userId: string): Promise<UserTier> {
  const { data, error } = await supabase
    .from("subscriptions")
    .select("plan, status, end_date")
    .eq("user_id", userId)
    .eq("status", "active")
    .gt("end_date", new Date().toISOString())
    .limit(1);

  if (error) {
    console.error("TIER_FETCH_FAILED", error);
    return "free";
  }
  return data && data.length > 0 ? "premium" : "free";
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [authError, setAuthError] = useState("");
  /* The tier is stored together with the user id it was loaded for, so a page
     never sees a stale "free" for a user whose tier is still loading. */
  const [tierState, setTierState] = useState<{ userId: string | null; tier: UserTier }>({
    userId: null,
    tier: "free",
  });
  const tierReady = !user || tierState.userId === user.id;
  const tier: UserTier = user && tierState.userId === user.id ? tierState.tier : "free";

  const refreshTier = useCallback(async () => {
    if (!user?.id) return;
    const userId = user.id;
    const fetched = await fetchTier(userId);
    setTierState({ userId, tier: fetched });
  }, [user?.id]);

  useEffect(() => {
    refreshTier();
  }, [refreshTier]);

  const userWithTier = useMemo(
    () => (user ? { ...user, tier } : null),
    [user, tier]
  );

  useEffect(() => {
    /* If Google/Supabase could not finish the sign-in, they send the user
       back with ?error=...&error_description=... (or the same in the #hash).
       Read it once, show it on the login/sign-up page, and clean the URL. */
    try {
      const searchParams = new URLSearchParams(window.location.search);
      const hashClean = window.location.hash.replace(/^#/, "");
      const hashParams = new URLSearchParams(hashClean);

      const rawDescription =
        searchParams.get("error_description") ||
        hashParams.get("error_description") ||
        searchParams.get("error") ||
        hashParams.get("error") ||
        searchParams.get("message") ||
        hashParams.get("message");

      if (rawDescription) {
        const decoded = decodeURIComponent(rawDescription.replace(/\+/g, " "));
        setAuthError(decoded);
        // Clean URL to prevent repeated error states on re-render
        window.history.replaceState(null, "", window.location.pathname);
      }
    } catch {
      // Safe fallback if URL decoding fails
    }
  }, []);

  useEffect(() => {
    const loadUser = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      setUser(session?.user ? toUser(session.user) : null);
      setIsLoading(false);
    };

    loadUser();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user ? toUser(session.user) : null);
      setIsLoading(false);

      // Admin alert: once per user per browser session. Supabase also emits SIGNED_IN
      // when the tab regains focus, so the flag in sessionStorage stops repeat alerts.
      try {
        if (event === "SIGNED_OUT") {
          Object.keys(window.sessionStorage)
            .filter((k) => k.startsWith("pt_signin_alert:"))
            .forEach((k) => window.sessionStorage.removeItem(k));
        } else if (event === "SIGNED_IN" && session) {
          const flag = `pt_signin_alert:${session.user.id}`;
          if (!window.sessionStorage.getItem(flag)) {
            window.sessionStorage.setItem(flag, "1");
            supabase.functions.invoke("notify-admin", { body: {} }).catch(() => { });
          }
        }
      } catch {
        // Storage blocked: skip the alert rather than risk sending repeats.
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const signIn = async (email: string, password: string) => {
    setIsLoading(true);

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setIsLoading(false);

    if (error) {
      return {
        success: false,
        error: error.message,
      };
    }

    if (data.user) {
      setUser({
        id: data.user.id,
        name: data.user.user_metadata?.name || "User",
        email: data.user.email || "",
        tier: "free",
        joinedDate: "",
        country: "",
        savedArticles: 0,
        readingStreak: 0,
      });

      return { success: true };
    }

    return {
      success: false,
      error: "Login failed",
    };
  };
  const signUp = async (
    email: string,
    password: string,
    metadata?: Record<string, unknown>
  ) => {
    setIsLoading(true);

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${window.location.origin}/login`,
        data: metadata,
      },
    });

    setIsLoading(false);

    if (error) {
      return {
        success: false,
        error: error.message,
      };
    }

    // If the project has email confirmation disabled, Supabase returns an
    // active session immediately — sign the user in right away instead of
    // making them wait on a confirmation email that was never sent.
    if (data.session && data.user) {
      setUser({
        id: data.user.id,
        name: (metadata?.name as string) || data.user.email?.split("@")[0] || "User",
        email: data.user.email || "",
        tier: "free",
        joinedDate: "",
        country: (metadata?.country as string) || "",
        savedArticles: 0,
        readingStreak: 0,
      });
      return { success: true, needsEmailConfirmation: false };
    }

    return { success: true, needsEmailConfirmation: true };
  };

  const resetPassword = async (email: string) => {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    });

    if (error) {
      return {
        success: false,
        error: error.message,
      };
    }

    return {
      success: true,
    };
  };
  const signInWithGoogle = async () => {
    const origin = window.location.origin.replace(/\/$/, "");
    const redirectTo = `${origin}/dashboard`;

    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        /* Must be listed under Supabase > Authentication > URL Configuration
           > Redirect URLs (for localhost AND the live domain). */
        redirectTo,
        queryParams: {
          access_type: "offline",
          prompt: "select_account",
        },
      },
    });

    if (error) {
      return { success: false, error: error.message };
    }

    // The browser now leaves for Google; nothing more to do here.
    return { success: true };
  };

  const signOut = async () => {
    await supabase.auth.signOut();
    setUser(null);
  };

  const upgradeToPremoium = () => {
    if (user) setTierState({ userId: user.id, tier: "premium" });
  };

  return (
    <AuthContext.Provider
      value={{
        user: userWithTier,
        isSignedIn: !!user,
        isLoading: isLoading || !tierReady,
        signIn,
        signUp,
        signInWithGoogle,
        authError,
        clearAuthError: () => setAuthError(""),
        resetPassword,
        signOut,
        upgradeToPremoium,
        refreshTier,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
