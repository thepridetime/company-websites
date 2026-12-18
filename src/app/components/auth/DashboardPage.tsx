import { Link, Navigate, useNavigate } from "react-router";
import { useAuth } from "../../context/AuthContext";
import {
  User,
  BookOpen,
  Bell,
  CreditCard,
  Settings,
  TrendingUp,
  Bookmark,
  Clock,
  LogOut,
  Crown,
  ChevronRight,
  ChevronDown,
  Check,
  Newspaper,
  Shield,
  Download,
  Smartphone,
  Monitor,
  Search,
  Headphones,
  Edit3,
  Layers,
  Flame,
  CheckCircle2,
  Trash2,
  ExternalLink,
  Menu,
  X,
  Compass,
  ArrowUpRight,
  ArrowRight,
  Mail,
  Cpu,
  Briefcase,
  Globe,
  Rocket,
  Zap,
  HeartPulse,
  ShieldCheck,
  SlidersHorizontal,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import {
  MIN_PASSWORD_LENGTH,
  signOutOtherSessions,
} from "../../../lib/accountSecurity";
import { PrideLogo } from "../PrideLogo";
import { supabase } from "../../../lib/supabase";
import {
  NEWSLETTER_CATALOG,
  setNewsletterSubscribed,
  getLocalNewsletterPreferences,
} from "../../../lib/newsletterPreferences";
import { saveArticle, unsaveArticle, listSavedArticles } from "../../../lib/savedArticles";
import {
  clearReadingHistory,
  getReadingHistoryPage,
  getReadingStats,
  isHistoryPaused,
  removeReadItem,
  setHistoryPaused,
  type DailyReadPoint,
  type ReadItem,
} from "../../../lib/readingHistory";
import {
  NEWS_GENRES,
  ReaderInterestManager,
} from "../../../lib/readerInterests";
import { downloadExecutiveReport } from "../../../lib/reportDownload";
import { listAllArticles, type EditorialArticle } from "../../../lib/editorialApi";
import { nov2026EditionArticles } from "../../data/nov2026EditionData";
import { triggerAppInstallModal } from "../common/AppInstallPrompt";

type ReadItem = {
  title: string;
  category: string;
  path: string;
  read_at: string;
};

type SavedItem = {
  title: string;
  category: string;
  path: string;
  saved_at: string;
};

const DEMO_USER = {
  id: "demo-user",
  name: "Reader",
  email: "reader@thepridetimes.com",
  tier: "premium" as const,
  avatar: undefined as string | undefined,
};

type DashboardTab =
  | "overview"
  | "news"
  | "magazines"
  | "saved"
  | "history"
  | "newsletters"
  | "notifications"
  | "settings";

const EDITORIAL_ALERTS = [
  {
    key: "breaking-news",
    title: "Breaking News & Special Bulletins",
    description: "Real-time alerts on major market disruptions, policy decisions, and global business events.",
  },
  {
    key: "morning-digest",
    title: "Morning Market Briefing",
    description: "Daily pre-market analysis delivered every morning before markets open.",
  },
  {
    key: "executive-briefing",
    title: "Executive & Leadership Roundups",
    description: "Exclusive CEO interviews, corporate governance summaries, and long-term strategic insights.",
  },
];

const DEMO_SAVED_ARTICLES: SavedItem[] = [
  {
    title: "10 Breathtaking Destinations to Visit",
    category: "Travel & Culture",
    path: "/featured",
    saved_at: "Sep 4, 2026",
  },
  {
    title: "The Next Frontier: Quantum Supremacy in Financial Modelling",
    category: "Technology",
    path: "/technology",
    saved_at: "Sep 3, 2026",
  },
  {
    title: "Global Central Banks Pivot on Real-Time Settlement Architecture",
    category: "Markets & Finance",
    path: "/markets",
    saved_at: "Sep 2, 2026",
  },
];

const DASHBOARD_REPORTS = [
  { title: "Global AI Readiness Index 2026", category: "Technology", pages: 48 },
  { title: "India Economic Outlook 2026-2030", category: "Macroeconomics", pages: 56 },
  { title: "Clean Energy Investment Report Q1 2026", category: "Energy", pages: 34 },
  { title: "Global Cybersecurity Threat Report 2026", category: "Security", pages: 61 },
  { title: "World's 100 Best-Managed Companies", category: "Governance", pages: 72 },
];

const MAGAZINE_CATEGORIES = [
  {
    name: "Politics",
    image: "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=400&q=80",
    path: "/white-house-watch",
  },
  {
    name: "Technology",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=400&q=80",
    path: "/technology",
  },
  {
    name: "Business",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=400&q=80",
    path: "/business-news",
  },
  {
    name: "Health",
    image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=400&q=80",
    path: "/healthcare",
  },
  {
    name: "Lifestyle",
    image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=400&q=80",
    path: "/consumer-retail",
  },
  {
    name: "Featured",
    image: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=400&q=80",
    path: "/featured",
  },
];

function formatReadTime(iso: string): string {
  try {
    const d = new Date(iso);
    const now = new Date();
    const diffMs = now.getTime() - d.getTime();
    const diffMins = Math.floor(diffMs / (60 * 1000));
    if (diffMins < 1) return "Just now";
    if (diffMins < 60) return `${diffMins}m ago`;
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `${diffHours}h ago`;
    const diffDays = Math.floor(diffHours / 24);
    if (diffDays === 1) return "Yesterday";
    if (diffDays < 7) return `${diffDays}d ago`;
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  } catch {
    return "Recently";
  }
}

function getArticleThumbnail(title: string, category: string): string {
  const t = (title + " " + category).toLowerCase();
  if (t.includes("quantum") || t.includes("ai") || t.includes("chip") || t.includes("tech") || t.includes("robot")) {
    return "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=200&q=80";
  }
  if (t.includes("bank") || t.includes("settlement") || t.includes("market") || t.includes("stock") || t.includes("finance")) {
    return "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=200&q=80";
  }
  if (t.includes("destination") || t.includes("travel") || t.includes("culture") || t.includes("lifestyle")) {
    return "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=200&q=80";
  }
  if (t.includes("health") || t.includes("pharma") || t.includes("bio") || t.includes("medical")) {
    return "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=200&q=80";
  }
  if (t.includes("energy") || t.includes("solar") || t.includes("oil") || t.includes("gas") || t.includes("power")) {
    return "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=200&q=80";
  }
  return "https://images.unsplash.com/photo-1585829365295-ab7cd400c167?auto=format&fit=crop&w=200&q=80";
}

export function DashboardPage() {
  const { user, isSignedIn, isLoading, signOut } = useAuth();
  const navigate = useNavigate();

  const [dataLoading, setDataLoading] = useState(true);
  const [recentlyRead, setRecentlyRead] = useState<ReadItem[]>([]);
  const [historySearch, setHistorySearch] = useState("");
  const [historyFilter, setHistoryFilter] = useState<
    "all" | "article" | "magazine" | "newsletter" | "in_progress"
  >("all");
  const [historyPaused, setHistoryPausedState] = useState(() => isHistoryPaused(user?.id));
  const [historyHasMore, setHistoryHasMore] = useState(false);
  const [historyTotal, setHistoryTotal] = useState(0);
  const [loadingMoreHistory, setLoadingMoreHistory] = useState(false);
  const [savedArticles, setSavedArticles] = useState<SavedItem[]>([]);
  const [savedSearch, setSavedSearch] = useState("");
  const [savedTypeFilter, setSavedTypeFilter] = useState<
    "all" | "article" | "magazine" | "newsletter"
  >("all");
  const [savedSort, setSavedSort] = useState<"newest" | "oldest" | "read_time">("newest");
  const [articlesThisMonth, setArticlesThisMonth] = useState(0);
  const [readsLastMonth, setReadsLastMonth] = useState(0);
  const [readsThisYear, setReadsThisYear] = useState(0);
  const [totalReads, setTotalReads] = useState(0);
  const [topCategories, setTopCategories] = useState<{ category: string; count: number }[]>([]);
  const [dailyActivity, setDailyActivity] = useState<DailyReadPoint[]>([]);
  const [lastMonthActivity, setLastMonthActivity] = useState<DailyReadPoint[]>([]);
  const [yearlyActivity, setYearlyActivity] = useState<DailyReadPoint[]>([]);
  const [editorialPrefs, setEditorialPrefs] = useState<Record<string, boolean>>({
    "breaking-news": true,
    "morning-digest": true,
    "executive-briefing": false,
  });
  const [notifSaved, setNotifSaved] = useState(false);
  const [profileName, setProfileName] = useState("");
  const [profileCountry, setProfileCountry] = useState("India");
  const [profileBio, setProfileBio] = useState("");
  const [profileMsg, setProfileMsg] = useState<{ kind: "ok" | "error"; text: string } | null>(null);
  const [profileSaving, setProfileSaving] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [pwdMsg, setPwdMsg] = useState<{ kind: "ok" | "error"; text: string } | null>(null);
  const [pwdSaving, setPwdSaving] = useState(false);
  const [streak, setStreak] = useState(0);
  const interestManager = useMemo(() => new ReaderInterestManager(user?.id), [user?.id]);
  const [selectedGenreIds, setSelectedGenreIds] = useState<string[]>(() =>
    interestManager.getSelectedIds()
  );
  const [focusedGenre, setFocusedGenre] = useState<string | "for-you">("for-you");
  const [showGenreEditor, setShowGenreEditor] = useState(false);

  useEffect(() => {
    setSelectedGenreIds(interestManager.getSelectedIds());
  }, [interestManager]);

  const handleToggleGenre = (genreId: string) => {
    const next = interestManager.toggleGenre(genreId);
    setSelectedGenreIds(next);
    if (focusedGenre !== "for-you" && !next.includes(focusedGenre)) {
      setFocusedGenre("for-you");
    }
  };
  const [joinedDate, setJoinedDate] = useState("");
  const [subscribed, setSubscribed] = useState<Record<string, boolean>>({});
  const [searchQuery, setSearchQuery] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [timeFilter, setTimeFilter] = useState("This Month");
  const [timeMenuOpen, setTimeMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<DashboardTab>("overview");
  const [latestStories, setLatestStories] = useState<EditorialArticle[]>([]);

  const resolveArticleMeta = (
    path: string,
    title: string,
    category?: string,
    savedImg?: string,
    savedReadTime?: string,
    contentType?: string
  ) => {
    const cleanPath = (path || "").toLowerCase();
    const cleanTitle = (title || "").trim().toLowerCase();

    const dbMatch = latestStories.find(
      (s) =>
        `/news/${s.section_slug || "world"}/${s.slug}`.toLowerCase() === cleanPath ||
        s.title.trim().toLowerCase() === cleanTitle
    );
    const editionMatch = nov2026EditionArticles.find(
      (a) =>
        `/article/${a.id}`.toLowerCase() === cleanPath ||
        a.title.trim().toLowerCase() === cleanTitle
    );

    const image =
      savedImg ||
      dbMatch?.hero_image_url ||
      editionMatch?.image ||
      getArticleThumbnail(title, category);

    const rawReadTime =
      savedReadTime ||
      dbMatch?.read_time ||
      editionMatch?.readTime ||
      (contentType === "magazine"
        ? "12 min read"
        : contentType === "report"
          ? "15 min read"
          : contentType === "newsletter"
            ? "4 min read"
            : "5 min read");

    const parsedMins = parseInt(rawReadTime, 10);
    const mins = Number.isFinite(parsedMins) && parsedMins > 0 ? parsedMins : 5;

    return { image, readTime: rawReadTime, mins };
  };

  const selectTab = (tab: DashboardTab) => {
    setActiveTab(tab);
    setSidebarOpen(false);
  };

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      setDataLoading(true);

      const userId = user?.id || "guest";
      const [saved, stats, historyPage, nlRes, sessionRes, dbArticles] = await Promise.all([
        listSavedArticles(userId),
        getReadingStats(userId),
        getReadingHistoryPage(userId, { limit: 15, offset: 0 }),
        user?.id
          ? supabase
              .from("newsletter_subscriptions")
              .select("newsletter_key, subscribed")
              .eq("user_id", user.id)
          : Promise.resolve({ data: [] }),
        supabase.auth.getSession(),
        listAllArticles({ status: "published" }),
      ]);

      if (cancelled) return;

      if (dbArticles && dbArticles.length > 0) {
        setLatestStories(dbArticles.slice(0, 30));
      }

      const createdAt = sessionRes.data?.session?.user?.created_at;
      if (createdAt) {
        setJoinedDate(
          new Date(createdAt).toLocaleDateString("en-US", {
            month: "short",
            year: "numeric",
          })
        );
      } else {
        setJoinedDate("Sep 2026");
      }

      setRecentlyRead(historyPage.items || []);
      setHistoryHasMore(historyPage.hasMore);
      setHistoryTotal(historyPage.total);
      setHistoryPausedState(isHistoryPaused(user?.id));
      setArticlesThisMonth(stats.readsThisMonth || 0);
      setReadsLastMonth(stats.readsLastMonth || 0);
      setReadsThisYear(stats.readsThisYear || 0);
      setTotalReads(stats.totalReads || 0);
      setTopCategories(stats.topCategories || []);
      setDailyActivity(stats.dailyActivity || []);
      setLastMonthActivity(stats.lastMonthActivity || []);
      setYearlyActivity(stats.yearlyActivity || []);
      setStreak(stats.streak || 0);

      if (user?.id) {
        try {
          const savedEd = localStorage.getItem(`tpt_editorial_alerts_${user.id}`);
          if (savedEd) setEditorialPrefs(JSON.parse(savedEd));
        } catch {
          // ignore
        }
        setProfileName(user.name || "");
        setProfileCountry(user.country || "India");
        supabase.auth.getUser().then(({ data }) => {
          const meta = data.user?.user_metadata ?? {};
          if (typeof meta.bio === "string") setProfileBio(meta.bio);
        });
      }

      if (user?.id) {
        setSavedArticles(saved || []);
      } else {
        setSavedArticles(saved.length > 0 ? saved : DEMO_SAVED_ARTICLES);
      }

      const map: Record<string, boolean> = {};
      const localPrefs = getLocalNewsletterPreferences(userId);
      for (const [k, v] of Object.entries(localPrefs)) {
        map[k] = v;
      }
      for (const row of nlRes.data ?? []) {
        map[row.newsletter_key] = row.subscribed;
      }
      setSubscribed(map);

      setDataLoading(false);
    };

    load();
  return () => {
      cancelled = true;
    };
  }, [user?.id]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const handleUnsave = async (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    e.stopPropagation();
    setSavedArticles((prev) => prev.filter((a) => a.path !== path));
    await unsaveArticle(user?.id || "guest", path);
  };

  const handleClearHistory = async () => {
    if (!window.confirm("Are you sure you want to clear your reading history?")) return;
    const ok = await clearReadingHistory(user?.id);
    if (ok) {
      setRecentlyRead([]);
      setHistoryHasMore(false);
      setHistoryTotal(0);
      setArticlesThisMonth(0);
      setTotalReads(0);
      setStreak(0);
    }
  };

  const handleRemoveHistoryItem = async (path: string) => {
    await removeReadItem(user?.id, path);
    setRecentlyRead((prev) => prev.filter((item) => item.path !== path));
    setHistoryTotal((t) => Math.max(0, t - 1));
    setTotalReads((t) => Math.max(0, t - 1));
  };

  const handleTogglePauseHistory = () => {
    const next = !historyPaused;
    setHistoryPaused(user?.id, next);
    setHistoryPausedState(next);
  };

  const handleToggleSaveFromHistory = async (item: ReadItem) => {
    const uid = user?.id || "guest";
    const alreadySaved = savedArticles.some((a) => a.path === item.path);
    if (alreadySaved) {
      setSavedArticles((prev) => prev.filter((a) => a.path !== item.path));
      await unsaveArticle(uid, item.path);
    } else {
      const nextSaved: SavedItem = {
        title: item.title,
        category: item.category,
        path: item.path,
        saved_at: new Date().toISOString(),
      };
      setSavedArticles((prev) => [nextSaved, ...prev]);
      await saveArticle(uid, {
        title: item.title,
        category: item.category,
        path: item.path,
      });
    }
  };

  const handleLoadMoreHistory = async () => {
    if (loadingMoreHistory || !historyHasMore) return;
    setLoadingMoreHistory(true);
    const page = await getReadingHistoryPage(user?.id || "guest", {
      limit: 15,
      offset: recentlyRead.length,
    });
    setRecentlyRead((prev) => [...prev, ...page.items]);
    setHistoryHasMore(page.hasMore);
    setHistoryTotal(page.total);
    setLoadingMoreHistory(false);
  };

  const handleToggleNewsletter = async (key: string) => {
    const nextVal = !subscribed[key];
    setSubscribed((prev) => ({ ...prev, [key]: nextVal }));
    await setNewsletterSubscribed(user?.id || "guest", key, nextVal);
  };

  const handleInstallClick = () => {
    triggerAppInstallModal();
  };

  if (isLoading) {
  return (
      <div className="min-h-screen bg-white flex items-center justify-center text-gray-900 text-sm">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-[#e31b23] border-t-transparent rounded-full animate-spin" />
          <span>Loading your personalized dashboard…</span>
        </div>
      </div>
    );
  }

  const activeUser = user || DEMO_USER;
  const isPremium = activeUser.tier === "premium";
  const userDisplayName = activeUser.name || "Reader";

  // Dynamic reading activity metrics per selected timeFilter (from real readingHistory stats)
  const activityByFilter: Record<string, { read: number; goal: number; trend: string }> = {
    "This Month": {
      read: articlesThisMonth,
      goal: 24,
      trend:
        readsLastMonth > 0
          ? `${articlesThisMonth >= readsLastMonth ? "+" : ""}${Math.round(((articlesThisMonth - readsLastMonth) / readsLastMonth) * 100)}% vs last month`
          : `${articlesThisMonth} read this month`,
    },
    "Last Month": {
      read: readsLastMonth,
      goal: 24,
      trend: `${readsLastMonth} of 24 monthly goal`,
    },
    "This Year": {
      read: readsThisYear,
      goal: 240,
      trend: `${readsThisYear} total reads in ${new Date().getFullYear()}`,
    },
  };
  const currentActivity = activityByFilter[timeFilter] || activityByFilter["This Month"];
  const readGoalTotal = currentActivity.goal;
  const currentReadCount = currentActivity.read;
  const trendLabel = currentActivity.trend;
  const goalPercent = Math.min(100, Math.round((currentReadCount / readGoalTotal) * 100));

  if (!isLoading && !isSignedIn) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="min-h-screen bg-white text-gray-950 flex">
      {/* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
          1. LEFT SIDEBAR (Editorial Black #111111)
      â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      {/* Mobile Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 w-64 bg-[#111111] text-gray-300 flex flex-col justify-between p-5 border-r border-gray-800 transition-transform duration-300 ease-in-out lg:static lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full"
        }`}
      >
        <div>
          {/* Logo & Tagline */}
          <div className="flex items-center justify-between pb-6 border-b border-slate-800">
            <Link to="/" className="flex items-center gap-2.5">
              <PrideLogo className="h-9 w-9" />
              <div>
                <span className="font-serif font-extrabold text-white text-[15px] tracking-wide block leading-tight">
                  THE <span className="text-[#e31b23]">PRIDE</span> TIMES
                </span>
                <span className="text-[10px] uppercase tracking-[0.14em] text-red-500 font-semibold block">
                  Read · Reflect · Rise
                </span>
              </div>
            </Link>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-1 text-slate-400 hover:text-white"
            >
              <X size={20} />
            </button>
          </div>

          {/* Navigation Menu Links */}
          <nav className="mt-6 space-y-1 text-[13px] font-medium">
            <button
              type="button"
              onClick={() => selectTab("overview")}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition cursor-pointer ${
                activeTab === "overview"
                  ? "bg-[#e31b23] text-white font-semibold shadow-md shadow-red-900/30"
                  : "text-slate-400 hover:text-white hover:bg-slate-800/60"
              }`}
            >
              <Layers size={17} />
              <span>Dashboard</span>
            </button>

            <button
              type="button"
              onClick={() => selectTab("news")}
              className={`w-full flex items-center gap-3 px-3.5 py-2 rounded-xl transition cursor-pointer ${
                activeTab === "news"
                  ? "bg-[#e31b23] text-white font-semibold shadow-md shadow-red-900/30"
                  : "text-slate-400 hover:text-white hover:bg-slate-800/60"
              }`}
            >
              <Newspaper size={17} />
              <span>Latest News</span>
            </button>

            <button
              type="button"
              onClick={() => selectTab("magazines")}
              className={`w-full flex items-center gap-3 px-3.5 py-2 rounded-xl transition cursor-pointer ${
                activeTab === "magazines"
                  ? "bg-[#e31b23] text-white font-semibold shadow-md shadow-red-900/30"
                  : "text-slate-400 hover:text-white hover:bg-slate-800/60"
              }`}
            >
              <Compass size={17} />
              <span>Magazines &amp; Reports</span>
            </button>

            <button
              type="button"
              onClick={() => selectTab("saved")}
              className={`w-full flex items-center gap-3 px-3.5 py-2 rounded-xl transition cursor-pointer ${
                activeTab === "saved"
                  ? "bg-[#e31b23] text-white font-semibold shadow-md shadow-red-900/30"
                  : "text-slate-400 hover:text-white hover:bg-slate-800/60"
              }`}
            >
              <Bookmark size={17} />
              <span>Saved Articles</span>
              {savedArticles.length > 0 && (
                <span className="ml-auto bg-slate-800 text-slate-300 text-[10.5px] px-2 py-0.5 rounded-full">
                  {savedArticles.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => selectTab("history")}
              className={`w-full flex items-center gap-3 px-3.5 py-2 rounded-xl transition cursor-pointer ${
                activeTab === "history"
                  ? "bg-[#e31b23] text-white font-semibold shadow-md shadow-red-900/30"
                  : "text-slate-400 hover:text-white hover:bg-slate-800/60"
              }`}
            >
              <Clock size={17} />
              <span>Reading History</span>
              {recentlyRead.length > 0 && (
                <span className="ml-auto bg-slate-800 text-slate-300 text-[10.5px] px-2 py-0.5 rounded-full">
                  {recentlyRead.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => selectTab("newsletters")}
              className={`w-full flex items-center gap-3 px-3.5 py-2 rounded-xl transition cursor-pointer ${
                activeTab === "newsletters"
                  ? "bg-[#e31b23] text-white font-semibold shadow-md shadow-red-900/30"
                  : "text-slate-400 hover:text-white hover:bg-slate-800/60"
              }`}
            >
              <Mail size={17} />
              <span>Newsletters</span>
            </button>

            <Link
              to="/premium"
              className="flex items-center gap-3 px-3.5 py-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/60 transition"
            >
              <Crown size={17} className="text-amber-400" />
              <span>My Subscriptions</span>
            </Link>

            <button
              type="button"
              onClick={() => selectTab("notifications")}
              className={`w-full flex items-center gap-3 px-3.5 py-2 rounded-xl transition cursor-pointer ${
                activeTab === "notifications"
                  ? "bg-[#e31b23] text-white font-semibold shadow-md shadow-red-900/30"
                  : "text-slate-400 hover:text-white hover:bg-slate-800/60"
              }`}
            >
              <Bell size={17} />
              <span>Notifications</span>
              <span className="ml-auto bg-[#e31b23] text-white text-[10px] font-bold px-1.5 py-0.2 rounded-full">
                1
              </span>
            </button>

            <button
              type="button"
              onClick={() => selectTab("settings")}
              className={`w-full flex items-center gap-3 px-3.5 py-2 rounded-xl transition cursor-pointer ${
                activeTab === "settings"
                  ? "bg-[#e31b23] text-white font-semibold shadow-md shadow-red-900/30"
                  : "text-slate-400 hover:text-white hover:bg-slate-800/60"
              }`}
            >
              <Settings size={17} />
              <span>Account Settings</span>
            </button>

            {isSignedIn ? (
              <button
                type="button"
                onClick={async () => {
                  await signOut();
                  navigate("/login", { replace: true });
                }}
                className="w-full flex items-center gap-3 px-3.5 py-2 rounded-xl text-slate-400 hover:text-red-400 hover:bg-slate-800/40 transition text-left"
              >
                <LogOut size={17} />
                <span>Log Out</span>
              </button>
            ) : (
              <Link
                to="/login"
                className="w-full flex items-center gap-3 px-3.5 py-2 rounded-xl text-slate-300 hover:text-white bg-slate-800/70 hover:bg-slate-800 transition text-left font-medium"
              >
                <User size={17} className="text-red-400" />
                <span>Sign In / Register</span>
              </Link>
            )}
          </nav>
        </div>

        {/* Go Premium Sidebar Widget */}
        <div className="mt-6 pt-4 border-t border-slate-800/80">
          <div className="relative overflow-hidden rounded-sm bg-slate-900 border border-slate-700 p-4 text-center">
            <div className="w-8 h-8 mx-auto mb-2 flex items-center justify-center rounded-sm bg-amber-400/10 border border-amber-400/30 text-amber-400">
              <Crown size={16} />
            </div>
            <h4 className="font-bold text-white text-[13px] tracking-wide">
              Go Premium
            </h4>
            <p className="text-[11px] text-slate-300 mt-1 mb-3 leading-snug">
              Unlock exclusive intelligence, ad-free reading &amp; download reports.
            </p>
            <Link
              to="/premium"
              className="inline-flex items-center justify-center gap-1.5 w-full py-1.5 px-3 rounded-sm bg-amber-400 text-slate-950 font-bold text-[11px] tracking-wide hover:bg-amber-300 transition"
            >
              Upgrade Now &rarr;
            </Link>
          </div>
        </div>
      </aside>

      {/* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
          2. MAIN CONTENT AREA (Editorial White Canvas)
      â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <main className="flex-1 flex flex-col min-w-0 overflow-y-auto bg-[#fafafa]">
        {/* Top Header Bar */}
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-gray-200 px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg shrink-0"
              aria-label="Open navigation menu"
            >
              <Menu size={20} />
            </button>

            <Link to="/" className="flex lg:hidden items-center gap-2 shrink-0">
              <PrideLogo className="h-7 w-7 shrink-0" />
              <span className="font-serif font-extrabold text-sm tracking-wide text-slate-900 hidden sm:inline whitespace-nowrap">
                THE <span className="text-[#DC2626]">PRIDE</span> TIMES
              </span>
            </Link>

            {/* Search Input */}
            <form onSubmit={handleSearchSubmit} className="relative flex-1 max-w-md">
              <Search
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search news, topics or articles..."
                className="w-full h-9 sm:h-10 pl-10 pr-4 bg-slate-100 hover:bg-slate-100/80 focus:bg-white text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 rounded-full border border-transparent focus:border-slate-300 focus:outline-none focus:ring-2 focus:ring-red-500/20 transition"
              />
            </form>
          </div>

          {/* Right Header Icons */}
          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            {/* Install App Quick Trigger */}
            <button
              type="button"
              onClick={handleInstallClick}
              title="Install The Pride Times App"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-red-50 text-red-600 hover:bg-red-100 text-xs font-semibold rounded-full border border-red-200 transition"
            >
              <Download size={13} className="animate-pulse" />
              <span className="hidden md:inline">Install App</span>
            </button>

            {/* Notifications */}
            <button
              type="button"
              onClick={() => selectTab("notifications")}
              className={`relative p-2 rounded-full transition cursor-pointer ${
                activeTab === "notifications"
                  ? "bg-red-50 text-[#DC2626]"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
              }`}
              aria-label="Notifications"
            >
              <Bell size={19} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#e31b23] rounded-full ring-2 ring-white" />
            </button>

            {/* User Profile Avatar Button (opens in-dashboard Account Settings) */}
            <button
              type="button"
              onClick={() => selectTab("settings")}
              title="Account Settings"
              className="flex items-center gap-2 pl-2 border-l border-slate-200 cursor-pointer"
            >
              <div className="relative">
                {activeUser.avatar ? (
                  <img
                    src={activeUser.avatar}
                    alt={activeUser.name}
                    referrerPolicy="no-referrer"
                    className="w-9 h-9 rounded-full object-cover ring-2 ring-slate-200"
                  />
                ) : (
                  <div className="w-9 h-9 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center ring-2 ring-slate-200">
                    <User size={18} />
                  </div>
                )}
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full ring-2 ring-white" />
              </div>
            </button>
          </div>
        </header>

        {/* Dashboard Canvas Container */}
        <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto w-full">
          {/* ==========================================================
              3. HERO WELCOME BANNER CARD (Dashboard Overview only)
          =========================================================== */}
          {activeTab === "overview" && (
          <section className="relative overflow-hidden bg-white rounded-sm border border-gray-200 p-6 sm:p-8">
            {/* Right decorative skyline illustration */}
            <div className="absolute right-0 top-0 bottom-0 w-1/2 hidden md:flex items-center justify-end overflow-hidden pointer-events-none">
              <img
                src="https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=700&q=80"
                alt="Skyline"
                className="absolute right-0 inset-y-0 h-full w-full object-cover opacity-20"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent" />
              <div className="relative z-10 text-right pr-7">
                <span className="font-serif italic text-2xl lg:text-3xl font-bold text-slate-900 block drop-shadow-sm">
                  The Pride Times
                </span>
                <span className="text-xs uppercase tracking-widest text-red-600 font-bold block mt-1">
                  News Today · Better Tomorrow
                </span>
              </div>
            </div>

            <div className="relative z-10 flex flex-col md:flex-row md:items-center gap-5">
              {/* Avatar with edit badge */}
              <div className="relative shrink-0 w-20 h-20">
                {activeUser.avatar ? (
                  <img
                    src={activeUser.avatar}
                    alt=""
                    className="w-20 h-20 rounded-full object-cover ring-4 ring-slate-100 shadow-md"
                  />
                ) : (
                  <div className="w-20 h-20 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center ring-4 ring-slate-50 border border-slate-200 shadow-sm">
                    <User size={34} />
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => selectTab("settings")}
                  title="Edit profile"
                  className="absolute bottom-0 right-0 w-6 h-6 rounded-full bg-[#0b132b] text-white flex items-center justify-center hover:bg-red-600 transition shadow cursor-pointer"
                >
                  <Edit3 size={12} />
                </button>
              </div>

              {/* Welcome text & badge strip */}
              <div>
                <div className="flex items-center gap-2.5 flex-wrap">
                  <h1 className="font-sans text-xl sm:text-2xl font-semibold text-slate-900 tracking-normal">
                    Welcome back, {userDisplayName}!
                  </h1>
                </div>
                <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                  Stay informed. Stay inspired.
                </p>

                {/* Simplified Membership Status Row */}
                <div className="flex items-center gap-2.5 flex-wrap mt-3">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100/70 text-slate-900 border border-amber-200 text-xs font-medium">
                    <Crown size={13} className="text-amber-600" />
                    <span>{isPremium ? "Premium Member" : "Free Reader"}</span>
                  </div>
                  <span className="text-xs text-slate-500">
                    Member since {joinedDate || "Sep 2026"}
                  </span>
                  {!isSignedIn && (
                    <Link
                      to="/login"
                      className="inline-flex items-center gap-1 rounded-full bg-slate-900 px-3 py-1 text-xs font-medium text-white hover:bg-[#e31b23] transition"
                    >
                      Sign In to Sync &rarr;
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </section>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* â”€â”€ LEFT COLUMN (7 COLS on overview, 12 COLS when focused) â”€â”€ */}
            {(activeTab === "overview" || activeTab === "news" || activeTab === "magazines") && (
            <div className={`${activeTab === "overview" ? "lg:col-span-7" : "lg:col-span-12"} space-y-6`}>
              {/* CARD: PERSONALIZED NEWS DESK (INTEREST-DRIVEN) */}
              {(activeTab === "overview" || activeTab === "news") && (() => {
                const DESK_ICONS: Record<string, typeof Cpu> = {
                  technology: Cpu,
                  markets: TrendingUp,
                  business: Briefcase,
                  world: Globe,
                  startups: Rocket,
                  energy: Zap,
                  healthcare: HeartPulse,
                  cybersecurity: ShieldCheck,
                };
                const activeDeskObj = NEWS_GENRES.find((g) => g.id === focusedGenre);
  return (
              <section className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-5 sm:p-6">
                {/* Clean Top Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3.5 border-b border-slate-100 mb-3.5">
                  <div className="flex items-center gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-[#DC2626] animate-pulse" />
                    <h2 className="font-sans text-[16px] font-semibold text-[#0F172A] tracking-tight">
                      {focusedGenre === "for-you"
                        ? "For You • Latest News"
                        : `${activeDeskObj?.label || "Latest"} Desk`}
                    </h2>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setShowGenreEditor(true)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 hover:text-[#0F172A] bg-[#F8FAFC] hover:bg-slate-100 border border-[#E2E8F0] rounded-lg px-3 py-1.5 transition cursor-pointer"
                    >
                      <SlidersHorizontal size={13} className="text-[#DC2626]" />
                      <span>Customize Feed</span>
                    </button>
                    <Link
                      to={
                        focusedGenre === "for-you"
                          ? "/breaking-news"
                          : activeDeskObj?.route || "/breaking-news"
                      }
                      className="text-xs font-semibold text-[#DC2626] hover:text-[#B91C1C] inline-flex items-center gap-1 group"
                    >
                      <span>View All</span>
                      <ArrowRight size={13} className="group-hover:translate-x-0.5 transition" />
                    </Link>
                  </div>
                </div>

                {/* Option A: Collapsed Pill Bar */}
                <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-4 border-b border-slate-100">
                  <button
                    type="button"
                    onClick={() => setFocusedGenre("for-you")}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap border transition cursor-pointer ${
                      focusedGenre === "for-you"
                        ? "bg-[#0F172A] text-white border-[#0F172A] shadow-xs"
                        : "bg-white text-slate-600 border-[#E2E8F0] hover:border-slate-300 hover:text-slate-900"
                    }`}
                  >
                    For You
                  </button>
                  {NEWS_GENRES.filter((g) => selectedGenreIds.includes(g.id)).map((genre) => {
                    const DeskIcon = DESK_ICONS[genre.id] || Newspaper;
                    const isFocused = focusedGenre === genre.id;
  return (
                      <button
                        key={genre.id}
                        type="button"
                        onClick={() => setFocusedGenre(genre.id)}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap border transition cursor-pointer ${
                          isFocused
                            ? "bg-[#DC2626] text-white border-[#DC2626] shadow-xs"
                            : "bg-white text-slate-700 border-[#E2E8F0] hover:border-slate-300 hover:bg-slate-50"
                        }`}
                      >
                        <DeskIcon size={12} className={isFocused ? "text-white" : "text-slate-400"} />
                        <span>{genre.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Slide-Over Desk Customizer Drawer */}
                {showGenreEditor && (
                  <div className="fixed inset-0 z-50 flex justify-end">
                    <div
                      className="fixed inset-0 bg-slate-950/40 backdrop-blur-[1px] transition-opacity"
                      onClick={() => setShowGenreEditor(false)}
                      aria-hidden="true"
                    />
                    <aside
                      role="dialog"
                      aria-modal="true"
                      aria-label="Customize News Desks"
                      className="relative z-10 w-full max-w-md bg-white h-full shadow-2xl border-l border-slate-200 flex flex-col"
                    >
                      <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="text-[15px] font-semibold text-[#0F172A]">
                              Customize News Desks
                            </h3>
                            <span className="inline-flex items-center rounded-full bg-[#FEF2F2] border border-[#FCA5A5] px-2 py-0.5 text-[10.5px] font-semibold text-[#DC2626] tabular-nums">
                              {selectedGenreIds.length} selected
                            </span>
                          </div>
                          <p className="text-xs text-[#64748B] mt-0.5">
                            Follow desks to personalize your feed
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setShowGenreEditor(false)}
                          aria-label="Close desk customizer"
                          className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition cursor-pointer"
                        >
                          <X size={16} />
                        </button>
                      </div>

                      <div className="flex-1 overflow-y-auto px-6 py-4 space-y-2.5">
                        {NEWS_GENRES.map((genre) => {
                          const active = selectedGenreIds.includes(genre.id);
                          const DeskIcon = DESK_ICONS[genre.id] || Newspaper;
  return (
                            <button
                              key={genre.id}
                              type="button"
                              onClick={() => handleToggleGenre(genre.id)}
                              className={`w-full flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left border transition-all cursor-pointer ${
                                active
                                  ? "bg-[#FEF2F2] border-[#FCA5A5] shadow-[0_1px_2px_rgba(220,38,38,0.06)]"
                                  : "bg-[#F8FAFC] border-[#E2E8F0] hover:bg-white hover:border-slate-300 hover:-translate-y-0.5"
                              }`}
                            >
                              <div className="flex items-center gap-3 min-w-0">
                                <div
                                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors ${
                                    active
                                      ? "bg-[#DC2626] text-white"
                                      : "bg-white border border-[#E2E8F0] text-slate-600"
                                  }`}
                                >
                                  <DeskIcon size={16} />
                                </div>
                                <div className="min-w-0">
                                  <p className="text-[13.5px] font-semibold text-[#0F172A] leading-snug truncate">
                                    {genre.label}
                                  </p>
                                  <p className="text-[12px] text-[#64748B] mt-0.5 truncate">
                                    {genre.tagline}
                                  </p>
                                </div>
                              </div>
                              <span
                                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                                  active
                                    ? "bg-[#DC2626] border-[#DC2626] text-white"
                                    : "bg-white border-slate-300 text-transparent"
                                }`}
                              >
                                <Check size={11} strokeWidth={3} />
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      <div className="px-6 py-4 border-t border-slate-100 bg-slate-50/70 flex items-center justify-between gap-3">
                        <span className="text-[11px] text-[#64748B]">
                          At least 1 desk remains active
                        </span>
                        <button
                          type="button"
                          onClick={() => setShowGenreEditor(false)}
                          className="rounded-lg bg-[#DC2626] hover:bg-[#B91C1C] px-5 py-2 text-xs font-semibold text-white transition cursor-pointer"
                        >
                          Done
                        </button>
                      </div>
                    </aside>
                  </div>
                )}

                {/* Personalized News Feed */}
                {(() => {
                  const rawFeed =
                    latestStories.length > 0
                      ? latestStories.map((s) => ({
                          title: s.title,
                          dek: s.subheadline,
                          category: s.section_slug || "World",
                          section: s.section_slug || "World",
                          image: s.hero_image_url,
                          readTime: s.read_time || "4 min read",
                          date: s.published_at
                            ? new Date(s.published_at).toLocaleDateString("en-US", {
                                month: "short",
                                day: "numeric",
                                year: "numeric",
                              })
                            : "Nov 2026",
                          path: `/news/${s.section_slug || "world"}/${s.slug}`,
                        }))
                      : nov2026EditionArticles.map((s) => ({
                          title: s.title,
                          dek: s.dek,
                          category: s.category,
                          section: s.section,
                          image: s.image,
                          readTime: s.readTime || "4 min read",
                          date: s.publishedAt || "Nov 2026",
                          path: `/article/${s.id}`,
                        }));
                  const feed = interestManager.filterStories(rawFeed, focusedGenre);
                  const hero = feed[0];
                  const side = feed.slice(1, 5);
                  const moreGrid = activeTab === "news" ? feed.slice(5, 11) : [];
                  if (!hero) return null;

  return (
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
                        {/* Featured Top Story Card (6 cols) */}
                        <div className="lg:col-span-6 group flex flex-col">
                          <Link
                            to={hero.path}
                            className="flex-1 flex flex-col overflow-hidden rounded-xl bg-white border border-[#E2E8F0] hover:border-slate-300 hover:shadow-md transition-all"
                          >
                            <div className="relative aspect-[16/9] overflow-hidden bg-slate-100">
                              <img
                                src={hero.image}
                                alt={hero.title}
                                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                              />
                              <div
                                aria-hidden="true"
                                className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent"
                              />
                              <div className="absolute top-3 left-3 flex items-center gap-1.5">
                                <span className="bg-[#DC2626] text-white text-[10px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-md shadow-xs">
                                  Top Story
                                </span>
                                <span className="bg-slate-900/80 backdrop-blur-xs text-white text-[10px] font-medium uppercase tracking-wider px-2 py-0.5 rounded-md">
                                  {hero.category}
                                </span>
                              </div>
                            </div>
                            <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                              <div>
                                <h3 className="font-serif font-semibold text-[#0F172A] text-[17px] leading-snug group-hover:text-[#DC2626] transition line-clamp-2">
                                  {hero.title}
                                </h3>
                                <p className="text-[12.5px] text-[#64748B] mt-2 line-clamp-2 leading-relaxed">
                                  {hero.dek}
                                </p>
                              </div>
                              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500 font-medium">
                                <span>
                                  {hero.readTime.toLowerCase()} &bull; {hero.date}
                                </span>
                                <span className="inline-flex items-center gap-1 text-[#DC2626] font-semibold group-hover:translate-x-0.5 transition">
                                  Read <ArrowRight size={11} />
                                </span>
                              </div>
                            </div>
                          </Link>
                        </div>

                        {/* 4 Refined Stacking Stories (6 cols) */}
                        <div className="lg:col-span-6 flex flex-col justify-between gap-2.5">
                          {side.map((item) => (
                            <Link
                              key={item.path}
                              to={item.path}
                              className="group flex items-center gap-3.5 rounded-xl border border-slate-100 bg-[#F8FAFC]/60 hover:bg-white hover:border-[#E2E8F0] hover:shadow-xs p-2.5 transition-all"
                            >
                              <img
                                src={item.image}
                                alt={item.title}
                                className="w-24 h-[68px] rounded-lg object-cover shrink-0 bg-slate-100"
                              />
                              <div className="min-w-0 flex-1">
                                <span className="text-[10px] font-semibold uppercase tracking-wider text-[#DC2626] block mb-0.5">
                                  {item.category}
                                </span>
                                <h4 className="font-sans font-semibold text-[13.5px] text-[#0F172A] leading-snug group-hover:text-[#DC2626] transition line-clamp-2">
                                  {item.title}
                                </h4>
                                <span className="text-[11px] text-[#64748B] mt-1 block">
                                  {item.readTime.toLowerCase()} &bull; {item.date}
                                </span>
                              </div>
                            </Link>
                          ))}
                        </div>
                      </div>

                      {/* Additional News Grid on the dedicated Latest News tab */}
                      {moreGrid.length > 0 && (
                        <div className="pt-5 border-t border-slate-100 space-y-3.5">
                          <div className="flex items-center justify-between">
                            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                              More Latest Coverage
                            </h3>
                            <span className="text-[11px] text-slate-400">
                              {moreGrid.length} stories
                            </span>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {moreGrid.map((item) => (
                              <Link
                                key={item.path}
                                to={item.path}
                                className="group flex flex-col rounded-xl border border-[#E2E8F0] overflow-hidden hover:border-slate-300 hover:shadow-sm transition-all bg-white"
                              >
                                <div className="relative aspect-[16/9] overflow-hidden bg-slate-100">
                                  <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                                  />
                                  <span className="absolute top-2.5 left-2.5 bg-slate-900/80 backdrop-blur-xs text-white text-[9.5px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded">
                                    {item.category}
                                  </span>
                                </div>
                                <div className="p-3.5 flex-1 flex flex-col justify-between">
                                  <h4 className="font-sans font-semibold text-[13.5px] text-[#0F172A] leading-snug group-hover:text-[#DC2626] transition line-clamp-2">
                                    {item.title}
                                  </h4>
                                  <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-[#64748B]">
                                    <span>{item.readTime.toLowerCase()} &bull; {item.date}</span>
                                    <ArrowUpRight size={12} className="text-slate-400 group-hover:text-[#DC2626] transition" />
                                  </div>
                                </div>
                              </Link>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })()}
              </section>
                );
              })()}

              {/* CARD: YOUR MAGAZINES (Horizontal Cover Capsules) */}
              {(activeTab === "overview" || activeTab === "magazines") && (
              <section className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-5 sm:p-6">
                <div className="flex items-center justify-between pb-3.5 border-b border-slate-100 mb-4">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#DC2626]" />
                    <h2 className="font-sans text-[16px] font-semibold text-[#0F172A] tracking-tight">
                      Your Magazines
                    </h2>
                  </div>
                  <Link
                    to="/magazine"
                    className="text-xs font-semibold text-[#DC2626] hover:text-[#B91C1C] flex items-center gap-1 group"
                  >
                    Explore All <ChevronRight size={13} className="group-hover:translate-x-0.5 transition" />
                  </Link>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
                  {MAGAZINE_CATEGORIES.map((cat) => (
                    <Link
                      key={cat.name}
                      to={cat.path}
                      className="group flex flex-col active:scale-[0.98] transition-transform"
                    >
                      <div className="relative aspect-[4/5] w-full rounded-xl overflow-hidden border border-[#E2E8F0] shadow-xs group-hover:border-[#FCA5A5] group-hover:shadow-md transition-all">
                        <img
                          src={cat.image}
                          alt={cat.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/15 to-transparent" />
                        <span className="absolute bottom-2 inset-x-2 text-[11px] font-semibold text-white tracking-wide truncate">
                          {cat.name}
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
              )}

              {/* CARD: EXECUTIVE REPORTS DOWNLOADS */}
              {activeTab === "magazines" && (
              <section className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-5 sm:p-6">
                <div className="flex items-center justify-between pb-3.5 border-b border-slate-100 mb-4">
                  <div>
                    <h2 className="font-sans text-[16px] font-semibold text-[#0F172A] tracking-tight">
                      Executive Intelligence Reports
                    </h2>
                    <p className="text-xs text-[#64748B] mt-0.5">
                      Full-length research briefings available for immediate PDF download
                    </p>
                  </div>
                  <Link
                    to="/magazine"
                    className="text-xs font-semibold text-[#DC2626] hover:text-[#B91C1C] flex items-center gap-1 shrink-0"
                  >
                    All Briefings &rarr;
                  </Link>
                </div>

                <div className="divide-y divide-[#F1F5F9]">
                  {DASHBOARD_REPORTS.map((rep) => (
                    <div
                      key={rep.title}
                      className="py-3.5 first:pt-1 last:pb-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[#F8FAFC] rounded-xl px-2.5 -mx-2.5 transition-colors"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 text-[10.5px] font-semibold uppercase tracking-wider mb-1">
                          <span className="text-[#DC2626]">{rep.category}</span>
                          <span className="text-slate-300">&bull;</span>
                          <span className="text-[#64748B] font-medium">{rep.pages} pages &bull; PDF Briefing</span>
                        </div>
                        <h4 className="font-sans font-semibold text-[#0F172A] text-[13.5px] leading-snug line-clamp-1">
                          {rep.title}
                        </h4>
                      </div>
                      <button
                        type="button"
                        onClick={() => downloadExecutiveReport(rep.title)}
                        className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#0F172A] hover:bg-[#DC2626] active:scale-[0.98] px-3.5 py-2 text-[11.5px] font-semibold text-white transition-all cursor-pointer shrink-0"
                      >
                        <Download size={13} /> Download PDF
                      </button>
                    </div>
                  ))}
                </div>
              </section>
              )}
            </div>
            )}

            {/* â”€â”€ RIGHT COLUMN (5 COLS on overview, 12 COLS when focused) â”€â”€ */}
            {(activeTab === "overview" || activeTab === "saved" || activeTab === "history" || activeTab === "newsletters" || activeTab === "notifications" || activeTab === "settings") && (
            <div className={`${activeTab === "overview" ? "lg:col-span-5" : "lg:col-span-12"} space-y-6`}>
              {/* CARD: 7-DAY READING ACTIVITY DIAGRAM & DESK BREAKDOWN (Overview only) */}
              {activeTab === "overview" && (
              <section id="reading-activity-section" className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 space-y-5">
                <div className="flex items-center justify-between pb-3.5 border-b border-slate-100">
                  <div>
                    <h2 className="font-sans text-[16px] font-medium text-slate-900 tracking-normal">
                      Reading Activity
                    </h2>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      {timeFilter === "This Year"
                        ? `Jan – Dec ${new Date().getFullYear()}`
                        : timeFilter === "Last Month"
                          ? "Last month by week"
                          : "Last 7 days"}{" "}
                      &bull; {currentReadCount} / {readGoalTotal} {timeFilter.toLowerCase()} goal
                    </p>
                  </div>
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setTimeMenuOpen((prev) => !prev)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-xs hover:border-slate-300 hover:bg-slate-50 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626]/20 transition cursor-pointer"
                    >
                      <span>{timeFilter}</span>
                      <ChevronDown
                        size={13}
                        className={`text-slate-400 transition-transform ${timeMenuOpen ? "rotate-180" : ""}`}
                      />
                    </button>
                    {timeMenuOpen && (
                      <div className="absolute right-0 mt-1.5 w-36 rounded-xl border border-slate-200 bg-white shadow-lg z-30 overflow-hidden">
                        {["This Month", "Last Month", "This Year"].map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => {
                              setTimeFilter(opt);
                              setTimeMenuOpen(false);
                            }}
                            className={`flex w-full items-center justify-between px-3 py-2 text-left text-xs active:bg-slate-100 transition cursor-pointer ${
                              timeFilter === opt
                                ? "bg-[#FEF2F2] font-medium text-[#DC2626]"
                                : "text-slate-700 hover:bg-slate-50"
                            }`}
                          >
                            <span>{opt}</span>
                            {timeFilter === opt && <Check size={12} />}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Dynamic Period Bar Chart */}
                {(() => {
                  const points =
                    timeFilter === "This Year"
                      ? yearlyActivity.length > 0
                        ? yearlyActivity
                        : ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map((m) => ({
                            dayLabel: m,
                            count: 0,
                          }))
                      : timeFilter === "Last Month"
                        ? lastMonthActivity.length > 0
                          ? lastMonthActivity
                          : ["W1", "W2", "W3", "W4"].map((w) => ({
                              dayLabel: w,
                              count: 0,
                            }))
                        : dailyActivity.length > 0
                          ? dailyActivity
                          : ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => ({
                              dayLabel: d,
                              count: 0,
                            }));
                  const maxCount = Math.max(1, ...points.map((p) => p.count));
  return (
                    <div className="rounded-xl border border-slate-100 bg-slate-50/60 p-4">
                      <div className="flex items-end justify-between gap-2 h-28">
                        {points.map((pt, idx) => {
                          const heightPct = pt.count > 0 ? Math.max(16, Math.round((pt.count / maxCount) * 100)) : 8;
  return (
                            <div key={`${pt.dayLabel}-${idx}`} className="flex-1 flex flex-col items-center justify-end h-full gap-1.5">
                              <span className="text-[10px] font-medium text-slate-500 tabular-nums">
                                {pt.count > 0 ? pt.count : ""}
                              </span>
                              <div className="w-full max-w-[26px] flex-1 flex items-end">
                                <div
                                  className={`w-full rounded-t-md transition-all duration-500 ${
                                    pt.count > 0 ? "bg-[#e31b23]" : "bg-slate-200"
                                  }`}
                                  style={{ height: `${heightPct}%` }}
                                  title={`${pt.dayLabel}: ${pt.count} articles`}
                                />
                              </div>
                              <span className="text-[10px] text-slate-500 font-medium">
                                {pt.dayLabel}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })()}

                {/* Summary Metrics + Section Breakdown */}
                <div className="grid grid-cols-3 gap-2.5 text-center">
                  <div className="rounded-lg border border-slate-100 bg-slate-50/50 py-2.5 px-2">
                    <span className="text-base font-semibold text-slate-900 block tabular-nums">
                      {currentReadCount}
                    </span>
                    <span className="text-[10.5px] text-slate-500">{timeFilter}</span>
                  </div>
                  <div className="rounded-lg border border-slate-100 bg-slate-50/50 py-2.5 px-2">
                    <span className="text-base font-semibold text-emerald-700 block tabular-nums">
                      {streak}d
                    </span>
                    <span className="text-[10.5px] text-slate-500">Streak</span>
                  </div>
                  <div className="rounded-lg border border-slate-100 bg-slate-50/50 py-2.5 px-2">
                    <span className="text-base font-semibold text-slate-900 block tabular-nums">
                      {goalPercent}%
                    </span>
                    <span className="text-[10.5px] text-slate-500">Goal</span>
                  </div>
                </div>
              </section>
              )}

              {/* CARD: READING HISTORY (DEDICATED UPGRADED VIEW) */}
              {activeTab === "history" && (
              <section id="reading-history-section" className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 space-y-5">
                {/* Header + Pause & Clear Controls */}
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <Clock size={17} className="text-[#e31b23]" />
                    <h2 className="font-sans text-[16px] font-medium text-slate-900 tracking-normal">
                      Reading History
                    </h2>
                    {historyTotal > 0 && (
                      <span className="bg-[#F1F5F9] text-[#475569] text-[11px] font-semibold px-2.5 py-0.5 rounded-full tabular-nums">
                        {historyTotal}
                      </span>
                    )}
                    {historyPaused && (
                      <span className="bg-amber-100 text-amber-800 text-[10.5px] font-medium px-2 py-0.5 rounded-full">
                        Paused
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={handleTogglePauseHistory}
                      className={`text-xs font-medium px-2.5 py-1 rounded-lg border transition cursor-pointer ${
                        historyPaused
                          ? "border-amber-300 bg-amber-50 text-amber-800 hover:bg-amber-100"
                          : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900"
                      }`}
                    >
                      {historyPaused ? "Resume History" : "Pause History"}
                    </button>
                    {recentlyRead.length > 0 && (
                      <button
                        type="button"
                        onClick={handleClearHistory}
                        className="text-xs font-medium text-slate-400 hover:text-red-600 flex items-center gap-1 transition cursor-pointer px-2 py-1"
                        title="Clear all reading history"
                      >
                        <Trash2 size={12} /> Clear History
                      </button>
                    )}
                  </div>
                </div>

                {/* Compact Search & Filter Bar */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="relative flex-1 max-w-sm">
                    <Search
                      size={14}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                    <input
                      type="text"
                      value={historySearch}
                      onChange={(e) => setHistorySearch(e.target.value)}
                      placeholder="Search reading history..."
                      className="w-full rounded-lg border border-slate-200 bg-slate-50/70 pl-8 pr-3 py-1.5 text-xs text-slate-800 placeholder:text-slate-400 focus:border-slate-400 focus:bg-white focus:outline-none transition"
                    />
                  </div>

                  <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
                    {[
                      { id: "all" as const, label: "All" },
                      { id: "article" as const, label: "Articles" },
                      { id: "magazine" as const, label: "Magazines & Reports" },
                      { id: "newsletter" as const, label: "Newsletters" },
                      { id: "in_progress" as const, label: "In Progress" },
                    ].map((pill) => (
                      <button
                        key={pill.id}
                        type="button"
                        onClick={() => setHistoryFilter(pill.id)}
                        className={`px-2.5 py-1 rounded-full text-[11px] font-medium whitespace-nowrap border transition cursor-pointer ${
                          historyFilter === pill.id
                            ? "bg-slate-900 text-white border-slate-900"
                            : "bg-white text-slate-600 border-slate-200 hover:border-slate-400"
                        }`}
                      >
                        {pill.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Chronologically Grouped History List */}
                {(() => {
                  const q = historySearch.trim().toLowerCase();
                  const filtered = recentlyRead.filter((item) => {
                    if (historyFilter === "in_progress" && item.read_status !== "in_progress") {
                      return false;
                    }
                    if (
                      historyFilter === "magazine" &&
                      item.content_type !== "magazine" &&
                      item.content_type !== "report"
                    ) {
                      return false;
                    }
                    if (
                      (historyFilter === "article" || historyFilter === "newsletter") &&
                      item.content_type !== historyFilter
                    ) {
                      return false;
                    }
                    if (q) {
  return (
                        item.title.toLowerCase().includes(q) ||
                        (item.category || "").toLowerCase().includes(q)
                      );
                    }
                    return true;
                  });

                  if (filtered.length === 0) {
  return (
                      <div className="text-center py-8 px-4 rounded-xl border border-dashed border-slate-200 bg-slate-50/40">
                        <BookOpen size={28} className="mx-auto text-slate-300 mb-2" />
                        <p className="text-xs text-slate-600 font-medium">
                          {recentlyRead.length === 0
                            ? "No reading history recorded yet."
                            : "No history items match your current filter."}
                        </p>
                        <p className="text-[11px] text-slate-400 mt-1">
                          {recentlyRead.length === 0
                            ? "Articles, magazines, and reports you open will automatically appear here."
                            : "Try clearing the search box or switching filter pills."}
                        </p>
                        {recentlyRead.length === 0 && (
                          <Link
                            to="/breaking-news"
                            className="inline-block mt-3 text-xs font-medium text-red-600 hover:text-red-700"
                          >
                            Explore Latest Stories &rarr;
                          </Link>
                        )}
                      </div>
                    );
                  }

                  const now = new Date();
                  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
                  const yesterdayStart = todayStart - 86_400_000;
                  const weekStart = todayStart - 6 * 86_400_000;

                  const buckets: { label: string; items: ReadItem[] }[] = [
                    { label: "Today", items: [] },
                    { label: "Yesterday", items: [] },
                    { label: "Earlier this Week", items: [] },
                    { label: "Last Month & Older", items: [] },
                  ];

                  for (const item of filtered) {
                    const ts = new Date(item.read_at).getTime();
                    if (ts >= todayStart) buckets[0].items.push(item);
                    else if (ts >= yesterdayStart) buckets[1].items.push(item);
                    else if (ts >= weekStart) buckets[2].items.push(item);
                    else buckets[3].items.push(item);
                  }

  return (
                    <div className="space-y-5">
                      {buckets
                        .filter((b) => b.items.length > 0)
                        .map((bucket) => (
                          <div key={bucket.label} className="space-y-2.5">
                            <h3 className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 px-0.5">
                              {bucket.label}
                            </h3>
                            <div className="divide-y divide-[#F1F5F9] border-t border-[#F1F5F9]">
                              {bucket.items.map((item, idx) => {
                                const isSaved = savedArticles.some((a) => a.path === item.path);
                                const isCompleted = item.read_status === "completed";
                                const meta = resolveArticleMeta(
                                  item.path,
                                  item.title,
                                  item.category,
                                  item.image_url,
                                  item.read_time,
                                  item.content_type
                                );
                                const estReadMins = meta.mins;
                                const minsLeft = Math.max(1, Math.ceil((estReadMins * (100 - item.progress)) / 100));
                                const typeLabel =
                                  item.issue_label ||
                                  (item.content_type === "magazine"
                                    ? "Digital Magazine"
                                    : item.content_type === "report"
                                      ? "Executive Report"
                                      : item.content_type === "newsletter"
                                        ? "Newsletter"
                                        : "Article");

                                return (
                                  <div
                                    key={`${item.path}-${idx}`}
                                    className="group flex items-center justify-between gap-3 py-3.5 px-2 -mx-2 rounded-lg hover:bg-[#F8FAFC] transition-colors"
                                  >
                                    <Link
                                      to={item.path}
                                      className="flex items-start gap-3.5 min-w-0 flex-1"
                                    >
                                      <img
                                        src={meta.image}
                                        alt={item.title}
                                        className="w-[88px] h-[66px] rounded-lg object-cover shrink-0 bg-slate-100"
                                      />
                                      <div className="min-w-0 flex-1">
                                        <div className="flex flex-wrap items-center gap-1.5 mb-0.5">
                                          <span className="text-[10px] font-semibold uppercase tracking-wider text-[#DC2626] truncate max-w-[140px]">
                                            {item.category || "General"}
                                          </span>
                                          <span className="text-slate-300">&bull;</span>
                                          <span className="text-[11px] text-[#64748B]">
                                            {typeLabel}
                                          </span>
                                          <span className="text-slate-300">&bull;</span>
                                          <span className="text-[11px] text-slate-400">
                                            {formatReadTime(item.read_at)} &bull; {meta.readTime.toLowerCase()}
                                          </span>
                                        </div>
                                        <h4 className="font-sans font-semibold text-[13.5px] text-[#0F172A] leading-snug group-hover:text-[#DC2626] transition line-clamp-2">
                                          {item.title}
                                        </h4>
                                        {/* Inner 4px Progress Track */}
                                        <div className="mt-2 flex items-center gap-2.5 max-w-xs">
                                          <div className="h-1 flex-1 rounded-full bg-[#E2E8F0] overflow-hidden">
                                            <div
                                              className={`h-full rounded-full transition-all duration-300 ${
                                                isCompleted ? "bg-emerald-500" : "bg-[#DC2626]"
                                              }`}
                                              style={{ width: `${item.progress}%` }}
                                            />
                                          </div>
                                          <span
                                            className={`text-[10.5px] font-medium tabular-nums shrink-0 ${
                                              isCompleted ? "text-emerald-700" : "text-[#64748B]"
                                            }`}
                                          >
                                            {isCompleted
                                              ? "Completed"
                                              : `${item.progress}% read • ${minsLeft} min left`}
                                          </span>
                                        </div>
                                      </div>
                                    </Link>

                                    {/* Quick Actions: Resume pill + muted Bookmark & Remove */}
                                    <div className="flex items-center gap-1.5 shrink-0">
                                      {!isCompleted && (
                                        <Link
                                          to={item.path}
                                          className="hidden sm:inline-flex items-center rounded-full bg-[#FEF2F2] border border-[#FCA5A5] px-2.5 py-1 text-[11px] font-semibold text-[#DC2626] hover:bg-[#DC2626] hover:text-white active:scale-[0.97] transition"
                                        >
                                          Resume
                                        </Link>
                                      )}
                                      <button
                                        type="button"
                                        onClick={() => handleToggleSaveFromHistory(item)}
                                        title={isSaved ? "Saved to bookmarks" : "Save article"}
                                        className={`p-1.5 rounded-lg transition cursor-pointer ${
                                          isSaved
                                            ? "text-amber-500 bg-amber-50"
                                            : "text-slate-400 opacity-70 group-hover:opacity-100 hover:text-slate-700 hover:bg-slate-100"
                                        }`}
                                      >
                                        <Bookmark size={14} className={isSaved ? "fill-amber-400" : ""} />
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => handleRemoveHistoryItem(item.path)}
                                        title="Remove from history"
                                        className="p-1.5 rounded-lg text-slate-400 opacity-70 group-hover:opacity-100 hover:text-[#DC2626] hover:bg-red-50 transition cursor-pointer"
                                      >
                                        <X size={14} />
                                      </button>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        ))}

                      {historyHasMore && (
                        <div className="pt-2 text-center">
                          <button
                            type="button"
                            onClick={handleLoadMoreHistory}
                            disabled={loadingMoreHistory}
                            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-700 hover:border-slate-400 hover:text-slate-900 transition cursor-pointer disabled:opacity-50"
                          >
                            {loadingMoreHistory ? "Loading..." : "Load More History"}
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })()}
              </section>
              )}

              {/* CARD: SAVED ARTICLES */}
              {activeTab === "saved" && (
              <section id="saved-articles-section" className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-5 sm:p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <Bookmark size={17} className="text-[#DC2626]" />
                    <h2 className="font-sans text-[16px] font-semibold text-[#0F172A] tracking-tight">
                      Saved Articles
                    </h2>
                    {savedArticles.length > 0 && (
                      <span className="bg-[#F1F5F9] text-[#475569] text-[11px] font-semibold px-2.5 py-0.5 rounded-full tabular-nums">
                        {savedArticles.length}
                      </span>
                    )}
                  </div>
                  <Link
                    to="/featured"
                    className="text-xs font-semibold text-[#DC2626] hover:text-[#B91C1C] flex items-center gap-1 group"
                  >
                    Browse Latest News <ChevronRight size={13} className="group-hover:translate-x-0.5 transition" />
                  </Link>
                </div>

                {/* Matching Toolbar: Search + Filter Pills + Sort */}
                {savedArticles.length > 0 && (
                  <div className="space-y-3">
                    <div className="flex flex-col sm:flex-row gap-2.5">
                      <div className="relative flex-1">
                        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input
                          type="text"
                          value={savedSearch}
                          onChange={(e) => setSavedSearch(e.target.value)}
                          placeholder="Search saved articles..."
                          className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC]/70 py-2 pl-9 pr-3 text-xs text-slate-800 placeholder:text-slate-400 focus:border-[#DC2626] focus:bg-white focus:outline-none transition"
                        />
                      </div>
                      <select
                        value={savedSort}
                        onChange={(e) =>
                          setSavedSort(e.target.value as "newest" | "oldest" | "read_time")
                        }
                        aria-label="Sort saved articles"
                        className="rounded-lg border border-[#E2E8F0] bg-white px-3 py-2 text-xs font-medium text-slate-700 focus:border-[#DC2626] focus:outline-none cursor-pointer"
                      >
                        <option value="newest">Newest saved</option>
                        <option value="oldest">Oldest saved</option>
                        <option value="read_time">Shortest read</option>
                      </select>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      {[
                        { id: "all", label: "All" },
                        { id: "article", label: "Articles" },
                        { id: "magazine", label: "Magazines & Reports" },
                        { id: "newsletter", label: "Newsletters" },
                      ].map((pill) => (
                        <button
                          key={pill.id}
                          type="button"
                          onClick={() =>
                            setSavedTypeFilter(
                              pill.id as "all" | "article" | "magazine" | "newsletter"
                            )
                          }
                          className={`px-3 py-1 rounded-full text-[11px] font-medium border active:scale-[0.97] transition cursor-pointer ${
                            savedTypeFilter === pill.id
                              ? "bg-[#0F172A] text-white border-[#0F172A]"
                              : "bg-white text-[#64748B] border-[#E2E8F0] hover:border-slate-300"
                          }`}
                        >
                          {pill.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {(() => {
                  const getSavedMeta = (item: SavedItem) => {
                    const p = item.path.toLowerCase();
                    const type = p.includes("magazine")
                      ? "magazine"
                      : p.includes("newsletter")
                        ? "newsletter"
                        : "article";
                    const mins = type === "magazine" ? 12 : type === "newsletter" ? 4 : 5;
                    return { type, mins };
                  };

                  const q = savedSearch.trim().toLowerCase();
                  const filteredSaved = savedArticles
                    .filter((a) => {
                      const { type } = getSavedMeta(a);
                      if (savedTypeFilter !== "all" && type !== savedTypeFilter) return false;
                      if (q) {
                        const hay = `${a.title} ${a.category || ""}`.toLowerCase();
                        if (!hay.includes(q)) return false;
                      }
                      return true;
                    })
                    .sort((a, b) => {
                      if (savedSort === "read_time") {
                        return getSavedMeta(a).mins - getSavedMeta(b).mins;
                      }
                      const ta = a.saved_at ? new Date(a.saved_at).getTime() : 0;
                      const tb = b.saved_at ? new Date(b.saved_at).getTime() : 0;
                      return savedSort === "oldest" ? ta - tb : tb - ta;
                    });

                  if (savedArticles.length === 0 || filteredSaved.length === 0) {
  return (
                      <div className="text-center py-8 px-4">
                        <Bookmark size={28} className="mx-auto text-slate-300 mb-2" />
                        <p className="text-xs text-slate-500 font-medium">
                          {savedArticles.length === 0
                            ? "You haven't saved any articles yet."
                            : "No saved items match your current filter."}
                        </p>
                        <p className="text-[11px] text-slate-400 mt-1">
                          {savedArticles.length === 0
                            ? "Click the bookmark button on any story to save it for offline reading."
                            : "Try clearing the search box or switching filter pills."}
                        </p>
                        <Link
                          to="/breaking-news"
                          className="inline-block mt-3 text-xs font-semibold text-[#DC2626] hover:text-[#B91C1C]"
                        >
                          Browse Latest News &rarr;
                        </Link>
                      </div>
                    );
                  }

  return (
                    <>
                      <div className="divide-y divide-[#F1F5F9] border-t border-[#F1F5F9]">
                        {filteredSaved.map((a) => {
                          const { mins } = getSavedMeta(a);
                          const savedMeta = resolveArticleMeta(a.path, a.title, a.category);
                          const savedDateLabel = a.saved_at
                            ? a.saved_at.includes("T")
                              ? new Date(a.saved_at).toLocaleDateString("en-US", {
                                  month: "short",
                                  day: "numeric",
                                  year: "numeric",
                                })
                              : a.saved_at
                            : "Recently";

                          return (
                            <div
                              key={`${a.path}|${a.title}`}
                              className="group flex items-center justify-between gap-3 py-3.5 px-2 -mx-2 rounded-lg hover:bg-[#F8FAFC] transition-colors"
                            >
                              <Link to={a.path} className="flex items-center gap-3.5 min-w-0 flex-1">
                                <img
                                  src={savedMeta.image}
                                  alt={a.title}
                                  className="w-[88px] h-[66px] rounded-lg object-cover shrink-0 bg-slate-100"
                                />
                                <div className="min-w-0 flex-1">
                                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[#DC2626] block mb-0.5">
                                    {a.category || "Editorial"}
                                  </span>
                                  <h4 className="font-sans font-semibold text-[13.5px] text-[#0F172A] leading-snug group-hover:text-[#DC2626] transition line-clamp-2">
                                    {a.title}
                                  </h4>
                                  <span className="text-[11px] text-[#64748B] mt-1 block">
                                    Saved {savedDateLabel} &bull; {savedMeta.readTime.toLowerCase() || `${mins} min read`}
                                  </span>
                                </div>
                              </Link>
                              <div className="flex items-center gap-1.5 shrink-0">
                                <Link
                                  to={a.path}
                                  title="Open article"
                                  className="hidden sm:inline-flex items-center rounded-full border border-[#E2E8F0] bg-white px-2.5 py-1 text-[11px] font-medium text-slate-700 opacity-0 group-hover:opacity-100 hover:border-slate-300 hover:text-[#0F172A] transition"
                                >
                                  Open
                                </Link>
                                <button
                                  type="button"
                                  onClick={(e) => handleUnsave(e, a.path)}
                                  title="Remove from saved"
                                  className="p-1.5 rounded-lg text-amber-500 opacity-75 group-hover:opacity-100 hover:text-[#DC2626] hover:bg-red-50 active:scale-[0.95] transition cursor-pointer"
                                >
                                  <Bookmark size={14} className="fill-current" />
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      <div className="pt-3 border-t border-[#F1F5F9] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#64748B]">
                        <span>
                          Showing {filteredSaved.length} saved item{filteredSaved.length === 1 ? "" : "s"}
                        </span>
                        <Link
                          to="/breaking-news"
                          className="font-semibold text-[#DC2626] hover:text-[#B91C1C]"
                        >
                          Browse Latest News &rarr;
                        </Link>
                      </div>
                    </>
                  );
                })()}
              </section>
              )}

              {/* CARD: NEWSLETTER SUBSCRIPTIONS (SYNCED TO DB) */}
              {activeTab === "newsletters" && (
              <section id="newsletters-section" className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6">
                <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
                  <div className="flex items-center gap-2">
                    <Mail size={17} className="text-[#e31b23]" />
                    <h2 className="font-sans text-[16px] font-semibold text-slate-900 tracking-normal">
                      Editorial Newsletters
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => selectTab("notifications")}
                    className="text-xs font-bold text-red-600 hover:text-red-700 flex items-center gap-1 group cursor-pointer"
                  >
                    Manage All <ChevronRight size={13} className="group-hover:translate-x-0.5 transition" />
                  </button>
                </div>

                <p className="text-xs text-slate-500 mb-4">
                  Curated intelligence briefings delivered directly to {activeUser.email || "your inbox"}.
                </p>

                <div className="space-y-3">
                  {NEWSLETTER_CATALOG.slice(0, 4).map((nl) => {
                    const isSubbed = Boolean(subscribed[nl.key]);
  return (
                      <div
                        key={nl.key}
                        className="flex items-center justify-between gap-3 p-2.5 rounded-xl border border-slate-100 hover:border-slate-200 bg-slate-50/50"
                      >
                        <div className="min-w-0 flex-1">
                          <h4 className="font-sans text-[13.5px] font-semibold text-slate-900 leading-snug">
                            {nl.name}
                          </h4>
                          <span className="text-[10.5px] text-slate-400 block mt-0.5">
                            {nl.freq}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleToggleNewsletter(nl.key)}
                          className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                            isSubbed ? "bg-[#e31b23]" : "bg-slate-200"
                          }`}
                          role="switch"
                          aria-checked={isSubbed}
                        >
                          <span
                            className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                              isSubbed ? "translate-x-5" : "translate-x-0"
                            }`}
                          />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </section>
              )}

              {/* CARD: IN-DASHBOARD NOTIFICATIONS & ALERTS */}
              {activeTab === "notifications" && (
              <div id="notifications-section" className="space-y-6">
                <section className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100 mb-4">
                    <div className="flex items-center gap-2">
                      <Bell size={17} className="text-[#DC2626]" />
                      <div>
                        <h2 className="font-sans text-[16px] font-semibold text-[#0F172A] tracking-tight">
                          Editorial &amp; Market Alerts
                        </h2>
                        <p className="text-xs text-[#64748B] mt-0.5">
                          Control breaking news alerts and executive briefings inside your dashboard
                        </p>
                      </div>
                    </div>
                    {notifSaved && (
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
                        <Check size={13} /> Preferences updated
                      </span>
                    )}
                  </div>

                  <div className="divide-y divide-[#F1F5F9]">
                    {EDITORIAL_ALERTS.map((alert) => {
                      const on = !!editorialPrefs[alert.key];
                      return (
                        <div
                          key={alert.key}
                          className="py-4 first:pt-1 last:pb-1 flex items-center justify-between gap-4"
                        >
                          <div className="min-w-0 flex-1">
                            <p className="text-[13.5px] font-semibold text-[#0F172A]">
                              {alert.title}
                            </p>
                            <p className="text-xs text-[#64748B] mt-0.5 leading-relaxed">
                              {alert.description}
                            </p>
                          </div>
                          <button
                            type="button"
                            role="switch"
                            aria-checked={on}
                            onClick={() => {
                              const updated = { ...editorialPrefs, [alert.key]: !on };
                              setEditorialPrefs(updated);
                              if (user?.id) {
                                try {
                                  localStorage.setItem(
                                    `tpt_editorial_alerts_${user.id}`,
                                    JSON.stringify(updated)
                                  );
                                } catch {
                                  // ignore
                                }
                              }
                              setNotifSaved(true);
                              setTimeout(() => setNotifSaved(false), 2500);
                            }}
                            className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ${
                              on ? "bg-[#DC2626]" : "bg-slate-200"
                            }`}
                          >
                            <span
                              className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow transition duration-200 ${
                                on ? "translate-x-5" : "translate-x-0"
                              }`}
                            />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </section>

                <section className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-5 sm:p-6">
                  <div className="flex items-center gap-2 pb-4 border-b border-slate-100 mb-4">
                    <Mail size={17} className="text-[#DC2626]" />
                    <div>
                      <h2 className="font-sans text-[16px] font-semibold text-[#0F172A] tracking-tight">
                        Email Newsletters
                      </h2>
                      <p className="text-xs text-[#64748B] mt-0.5">
                        Delivered to {activeUser.email || "your inbox"}
                      </p>
                    </div>
                  </div>
                  <div className="divide-y divide-[#F1F5F9]">
                    {NEWSLETTER_CATALOG.map((nl) => {
                      const isSubbed = Boolean(subscribed[nl.key]);
                      return (
                        <div
                          key={nl.key}
                          className="py-3.5 first:pt-1 last:pb-1 flex items-center justify-between gap-4"
                        >
                          <div className="min-w-0 flex-1">
                            <p className="text-[13.5px] font-semibold text-[#0F172A]">{nl.name}</p>
                            <p className="text-xs text-[#64748B] mt-0.5">{nl.freq}</p>
                          </div>
                          <button
                            type="button"
                            role="switch"
                            aria-checked={isSubbed}
                            onClick={async () => {
                              await handleToggleNewsletter(nl.key);
                              setNotifSaved(true);
                              setTimeout(() => setNotifSaved(false), 2500);
                            }}
                            className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ${
                              isSubbed ? "bg-[#DC2626]" : "bg-slate-200"
                            }`}
                          >
                            <span
                              className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow transition duration-200 ${
                                isSubbed ? "translate-x-5" : "translate-x-0"
                              }`}
                            />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </section>

                <section className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-5 sm:p-6">
                  <div className="flex items-center gap-2 pb-3.5 border-b border-slate-100 mb-4">
                    <Settings size={16} className="text-slate-600" />
                    <h3 className="font-sans text-[15px] font-semibold text-[#0F172A]">
                      Account Quick Links
                    </h3>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => selectTab("settings")}
                      className="flex items-center gap-3 px-4 py-3 rounded-xl border border-[#E2E8F0] hover:border-slate-300 hover:bg-[#F8FAFC] text-xs font-semibold text-[#0F172A] transition cursor-pointer text-left"
                    >
                      <User size={15} className="text-slate-500" /> Account Settings
                    </button>
                    <Link
                      to="/premium"
                      className="flex items-center gap-3 px-4 py-3 rounded-xl border border-[#E2E8F0] hover:border-slate-300 hover:bg-[#F8FAFC] text-xs font-semibold text-[#0F172A] transition"
                    >
                      <CreditCard size={15} className="text-slate-500" /> Manage Subscription
                    </Link>
                    <Link
                      to="/dashboard/privacy"
                      className="flex items-center gap-3 px-4 py-3 rounded-xl border border-[#E2E8F0] hover:border-slate-300 hover:bg-[#F8FAFC] text-xs font-semibold text-[#0F172A] transition"
                    >
                      <Shield size={15} className="text-slate-500" /> Privacy &amp; Security
                    </Link>
                    <button
                      type="button"
                      onClick={() => selectTab("overview")}
                      className="flex items-center gap-3 px-4 py-3 rounded-xl border border-[#E2E8F0] hover:border-slate-300 hover:bg-[#F8FAFC] text-xs font-semibold text-[#0F172A] transition cursor-pointer text-left"
                    >
                      <ChevronRight size={15} className="text-slate-500 rotate-180" /> Back to Overview
                    </button>
                  </div>
                </section>
              </div>
              )}

              {/* CARD: IN-DASHBOARD ACCOUNT SETTINGS */}
              {activeTab === "settings" && (
              <div id="account-settings-section" className="space-y-6">
                <section className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100 mb-5">
                    <div className="flex items-center gap-2">
                      <Settings size={17} className="text-[#DC2626]" />
                      <div>
                        <h2 className="font-sans text-[16px] font-semibold text-[#0F172A] tracking-tight">
                          Account Settings
                        </h2>
                        <p className="text-xs text-[#64748B] mt-0.5">
                          Update your reader profile, password, and session security inside your dashboard
                        </p>
                      </div>
                    </div>
                  </div>

                  {profileMsg && (
                    <div
                      className={`mb-4 rounded-lg border px-3.5 py-2.5 text-xs font-medium ${
                        profileMsg.kind === "ok"
                          ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                          : "border-red-200 bg-red-50 text-[#DC2626]"
                      }`}
                    >
                      {profileMsg.text}
                    </div>
                  )}

                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      if (!profileName.trim()) {
                        setProfileMsg({ kind: "error", text: "Display name cannot be empty." });
                        return;
                      }
                      setProfileSaving(true);
                      setProfileMsg(null);
                      try {
                        const { error } = await supabase.auth.updateUser({
                          data: {
                            full_name: profileName.trim(),
                            name: profileName.trim(),
                            country: profileCountry.trim() || "India",
                            bio: profileBio.trim(),
                          },
                        });
                        if (error) throw error;
                        setProfileMsg({ kind: "ok", text: "Profile updated successfully." });
                      } catch (err: any) {
                        setProfileMsg({ kind: "error", text: err?.message || "Could not update profile." });
                      } finally {
                        setProfileSaving(false);
                      }
                    }}
                    className="space-y-4 max-w-xl"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                          Display Name
                        </label>
                        <input
                          type="text"
                          value={profileName}
                          onChange={(e) => setProfileName(e.target.value)}
                          placeholder="Your name"
                          className="w-full h-10 rounded-lg border border-[#E2E8F0] bg-white px-3 text-xs text-[#0F172A] focus:border-[#DC2626] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                          Country / Region
                        </label>
                        <input
                          type="text"
                          value={profileCountry}
                          onChange={(e) => setProfileCountry(e.target.value)}
                          placeholder="India"
                          className="w-full h-10 rounded-lg border border-[#E2E8F0] bg-white px-3 text-xs text-[#0F172A] focus:border-[#DC2626] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={activeUser.email || ""}
                        disabled
                        className="w-full h-10 rounded-lg border border-[#E2E8F0] bg-slate-50 px-3 text-xs text-slate-500 cursor-not-allowed"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                        Short Bio
                      </label>
                      <textarea
                        rows={3}
                        maxLength={160}
                        value={profileBio}
                        onChange={(e) => setProfileBio(e.target.value)}
                        placeholder="Role, industry focus, or reading interests..."
                        className="w-full rounded-lg border border-[#E2E8F0] bg-white p-3 text-xs text-[#0F172A] focus:border-[#DC2626] focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={profileSaving}
                      className="rounded-lg bg-[#DC2626] hover:bg-[#B91C1C] disabled:opacity-50 px-5 py-2.5 text-xs font-semibold text-white transition cursor-pointer"
                    >
                      {profileSaving ? "Saving..." : "Save Profile"}
                    </button>
                  </form>
                </section>

                <section className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-5 sm:p-6">
                  <div className="flex items-center gap-2 pb-4 border-b border-slate-100 mb-5">
                    <Shield size={17} className="text-[#DC2626]" />
                    <div>
                      <h3 className="font-sans text-[15px] font-semibold text-[#0F172A]">
                        Password &amp; Security
                      </h3>
                      <p className="text-xs text-[#64748B] mt-0.5">
                        Update your password or sign out of other active sessions
                      </p>
                    </div>
                  </div>

                  {pwdMsg && (
                    <div
                      className={`mb-4 rounded-lg border px-3.5 py-2.5 text-xs font-medium ${
                        pwdMsg.kind === "ok"
                          ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                          : "border-red-200 bg-red-50 text-[#DC2626]"
                      }`}
                    >
                      {pwdMsg.text}
                    </div>
                  )}

                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      if (newPassword.length < MIN_PASSWORD_LENGTH) {
                        setPwdMsg({
                          kind: "error",
                          text: `Password must be at least ${MIN_PASSWORD_LENGTH} characters.`,
                        });
                        return;
                      }
                      if (newPassword !== confirmPassword) {
                        setPwdMsg({ kind: "error", text: "Passwords do not match." });
                        return;
                      }
                      setPwdSaving(true);
                      setPwdMsg(null);
                      try {
                        const { error } = await supabase.auth.updateUser({ password: newPassword });
                        if (error) throw error;
                        setNewPassword("");
                        setConfirmPassword("");
                        setPwdMsg({ kind: "ok", text: "Password updated successfully." });
                      } catch (err: any) {
                        setPwdMsg({ kind: "error", text: err?.message || "Could not update password." });
                      } finally {
                        setPwdSaving(false);
                      }
                    }}
                    className="space-y-4 max-w-xl"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                          New Password
                        </label>
                        <input
                          type="password"
                          value={newPassword}
                          onChange={(e) => setNewPassword(e.target.value)}
                          placeholder={`Min ${MIN_PASSWORD_LENGTH} characters`}
                          className="w-full h-10 rounded-lg border border-[#E2E8F0] bg-white px-3 text-xs text-[#0F172A] focus:border-[#DC2626] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                          Confirm Password
                        </label>
                        <input
                          type="password"
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          placeholder="Re-enter password"
                          className="w-full h-10 rounded-lg border border-[#E2E8F0] bg-white px-3 text-xs text-[#0F172A] focus:border-[#DC2626] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <button
                        type="submit"
                        disabled={pwdSaving}
                        className="rounded-lg bg-[#0F172A] hover:bg-[#DC2626] disabled:opacity-50 px-5 py-2.5 text-xs font-semibold text-white transition cursor-pointer"
                      >
                        {pwdSaving ? "Updating..." : "Update Password"}
                      </button>
                      <button
                        type="button"
                        onClick={async () => {
                          const ok = await signOutOtherSessions();
                          setPwdMsg(
                            ok
                              ? { kind: "ok", text: "Signed out of all other devices." }
                              : { kind: "error", text: "Could not sign out other devices." }
                          );
                        }}
                        className="rounded-lg border border-[#E2E8F0] bg-white hover:border-[#DC2626] hover:text-[#DC2626] px-4 py-2.5 text-xs font-semibold text-slate-700 transition cursor-pointer"
                      >
                        Sign Out Other Devices
                      </button>
                      <Link
                        to="/dashboard/privacy"
                        className="text-xs font-semibold text-[#DC2626] hover:underline ml-auto"
                      >
                        Privacy &amp; Data &rarr;
                      </Link>
                    </div>
                  </form>
                </section>
              </div>
              )}

              {/* CARD: MOBILE & DESKTOP APP CONNECT (PWA) */}
              {activeTab === "overview" && (
              <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 to-slate-800 text-white p-6 shadow-md border border-slate-700">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-600 font-sans font-bold text-base text-white shadow-lg shadow-red-900/50">
                    PT
                  </div>
                  <div>
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-red-400 uppercase tracking-wider mb-1">
                      <Smartphone size={13} /> Mobile &amp; Desktop App Connected
                    </div>
                    <h3 className="font-sans font-semibold text-white text-base leading-snug">
                      Install The Pride Times App
                    </h3>
                    <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                      Instant standalone app on Windows, macOS, Android &amp; iOS. Lightning-fast offline reading &amp; live market alerts.
                    </p>
                    <button
                      type="button"
                      onClick={handleInstallClick}
                      className="mt-3.5 inline-flex items-center justify-center gap-2 rounded-xl bg-[#e31b23] px-4 py-2 text-xs font-bold text-white hover:bg-red-700 shadow-md transition cursor-pointer"
                    >
                      <Download size={13} /> Install on This Device
                    </button>
                  </div>
                </div>
              </section>
              )}
            </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
