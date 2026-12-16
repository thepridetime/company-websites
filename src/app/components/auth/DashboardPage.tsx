import { Link, useNavigate } from "react-router";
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
  Mail,
} from "lucide-react";
import { useEffect, useState } from "react";
import { PrideLogo } from "../PrideLogo";
import { supabase } from "../../../lib/supabase";
import {
  NEWSLETTER_CATALOG,
  setNewsletterSubscribed,
  getLocalNewsletterPreferences,
} from "../../../lib/newsletterPreferences";
import { unsaveArticle, listSavedArticles } from "../../../lib/savedArticles";
import { clearReadingHistory, getReadingStats } from "../../../lib/readingHistory";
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

type DashboardTab = "overview" | "news" | "magazines" | "saved" | "history" | "newsletters";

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
    path: "/politics",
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
    path: "/healthcare-pharma",
  },
  {
    name: "Lifestyle",
    image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=400&q=80",
    path: "/consumer-retail",
  },
  {
    name: "Sports",
    image: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=400&q=80",
    path: "/sports",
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
  const [savedArticles, setSavedArticles] = useState<SavedItem[]>([]);
  const [articlesThisMonth, setArticlesThisMonth] = useState(0);
  const [streak, setStreak] = useState(0);
  const [joinedDate, setJoinedDate] = useState("");
  const [subscribed, setSubscribed] = useState<Record<string, boolean>>({});
  const [searchQuery, setSearchQuery] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [timeFilter, setTimeFilter] = useState("This Month");
  const [activeTab, setActiveTab] = useState<DashboardTab>("overview");
  const [latestStories, setLatestStories] = useState<EditorialArticle[]>([]);

  const selectTab = (tab: DashboardTab) => {
    setActiveTab(tab);
    setSidebarOpen(false);
  };

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      setDataLoading(true);

      const userId = user?.id || "guest";
      const [saved, stats, nlRes, sessionRes, dbArticles] = await Promise.all([
        listSavedArticles(userId),
        getReadingStats(userId),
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
        setLatestStories(dbArticles.slice(0, 4));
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

      setRecentlyRead(stats.recent || []);
      setArticlesThisMonth(stats.readsThisMonth || 0);
      setStreak(stats.streak || 0);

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
      setArticlesThisMonth(0);
      setStreak(0);
    }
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

  // Dynamic reading activity metrics per selected timeFilter
  const baseMonthCount = articlesThisMonth > 0 ? (articlesThisMonth === 24 ? 16 : articlesThisMonth) : 4;
  const activityByFilter: Record<string, { read: number; goal: number; trend: string }> = {
    "This Month": { read: baseMonthCount, goal: 24, trend: "+12% vs last month" },
    "Last Month": { read: 21, goal: 24, trend: "+8% vs prior month" },
    "This Year": { read: 184, goal: 240, trend: "+24% vs last year" },
  };
  const currentActivity = activityByFilter[timeFilter] || activityByFilter["This Month"];
  const readGoalTotal = currentActivity.goal;
  const currentReadCount = currentActivity.read;
  const trendLabel = currentActivity.trend;
  const goalPercent = Math.min(100, Math.round((currentReadCount / readGoalTotal) * 100));

  return (
    <div className="min-h-screen bg-white text-gray-950 flex">
      {/* ─────────────────────────────────────────────────────────────
          1. LEFT SIDEBAR (Editorial Black #111111)
      ────────────────────────────────────────────────────────────── */}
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
                <span className="font-sans font-semibold text-white text-[16px] tracking-normal block leading-tight">
                  The Pride Times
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

            <Link
              to="/dashboard/notifications"
              className="flex items-center gap-3 px-3.5 py-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/60 transition"
            >
              <Bell size={17} />
              <span>Notifications</span>
              <span className="ml-auto bg-[#e31b23] text-white text-[10px] font-bold px-1.5 py-0.2 rounded-full">
                1
              </span>
            </Link>

            <Link
              to="/dashboard/profile"
              className="flex items-center gap-3 px-3.5 py-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/60 transition"
            >
              <Settings size={17} />
              <span>Account Settings</span>
            </Link>

            <Link
              to="/contact"
              className="flex items-center gap-3 px-3.5 py-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/60 transition"
            >
              <Headphones size={17} />
              <span>Help &amp; Support</span>
            </Link>

            {isSignedIn ? (
              <button
                type="button"
                onClick={() => {
                  signOut();
                  navigate("/");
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

      {/* ─────────────────────────────────────────────────────────────
          2. MAIN CONTENT AREA (Editorial White Canvas)
      ────────────────────────────────────────────────────────────── */}
      <main className="flex-1 flex flex-col min-w-0 overflow-y-auto bg-[#fafafa]">
        {/* Top Header Bar */}
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-gray-200 px-4 sm:px-8 py-3.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1 max-w-xl">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg"
              aria-label="Open navigation menu"
            >
              <Menu size={20} />
            </button>

            {/* Search Input */}
            <form onSubmit={handleSearchSubmit} className="relative w-full">
              <Search
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search news, topics or articles..."
                className="w-full h-10 pl-10 pr-4 bg-slate-100 hover:bg-slate-100/80 focus:bg-white text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 rounded-full border border-transparent focus:border-slate-300 focus:outline-none focus:ring-2 focus:ring-red-500/20 transition"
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
            <Link
              to="/dashboard/notifications"
              className="relative p-2 text-slate-600 hover:text-slate-900 rounded-full hover:bg-slate-100 transition"
              aria-label="Notifications"
            >
              <Bell size={19} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#e31b23] rounded-full ring-2 ring-white" />
            </Link>

            {/* User Profile Avatar Link */}
            <Link
              to="/dashboard/profile"
              className="flex items-center gap-2 pl-2 border-l border-slate-200"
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
                  <div className="w-9 h-9 rounded-full bg-slate-900 text-white font-bold flex items-center justify-center text-sm ring-2 ring-slate-200">
                    {userDisplayName.charAt(0)}
                  </div>
                )}
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full ring-2 ring-white" />
              </div>
            </Link>
          </div>
        </header>

        {/* Dashboard Canvas Container */}
        <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto w-full">
          {/* Sign-in prompt if guest */}
          {!isSignedIn && (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-3 px-4 py-2.5 rounded-sm bg-gray-100 border border-gray-200 text-gray-800 text-xs">
              <span>Sign in to sync your personal reading history and saved stories.</span>
              <Link
                to="/login"
                className="underline hover:text-red-700 font-semibold"
              >
                Sign In &rarr;
              </Link>
            </div>
          )}

          {/* ==========================================================
              3. HERO WELCOME BANNER CARD (Mockup matching)
          =========================================================== */}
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
                  <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-slate-900 to-slate-700 text-white font-serif font-bold text-3xl flex items-center justify-center ring-4 ring-slate-100 shadow-md">
                    {userDisplayName.charAt(0)}
                  </div>
                )}
                <Link
                  to="/dashboard/profile"
                  title="Edit profile photo"
                  className="absolute bottom-0 right-0 w-6 h-6 rounded-full bg-[#0b132b] text-white flex items-center justify-center hover:bg-red-600 transition shadow"
                >
                  <Edit3 size={12} />
                </Link>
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

                {/* Stat pills row */}
                <div className="flex items-center gap-2.5 sm:gap-3 flex-wrap mt-4">
                  {/* Articles read */}
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-red-50 text-red-700 border border-red-100 text-xs font-semibold">
                    <BookOpen size={14} className="text-red-600" />
                    <span>{dataLoading ? "…" : (articlesThisMonth || 24)} Articles Read</span>
                  </div>

                  {/* Saved articles */}
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-amber-50 text-amber-700 border border-amber-100 text-xs font-semibold">
                    <Bookmark size={14} className="text-amber-500" />
                    <span>{savedArticles.length > 0 ? savedArticles.length : 8} Saved Articles</span>
                  </div>

                  {/* Premium status */}
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-amber-100/70 text-slate-900 border border-amber-200 text-xs font-bold">
                    <Crown size={14} className="text-amber-600" />
                    <span>{isPremium ? "Premium (Active)" : "Premium Member"}</span>
                  </div>

                  {/* Member since */}
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-50 text-slate-700 border border-slate-200 text-xs font-medium">
                    <Clock size={14} className="text-slate-500" />
                    <span>Member Since {joinedDate || "Sep 2026"}</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ==========================================================
              4. DASHBOARD VIEW SWITCHER (Multi-Page Tabs)
          =========================================================== */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 border-b border-slate-200">
            {[
              { id: "overview" as const, label: "Overview" },
              { id: "news" as const, label: "Latest News" },
              { id: "magazines" as const, label: "Magazines & Reports" },
              { id: "saved" as const, label: `Saved Articles (${savedArticles.length})` },
              { id: "history" as const, label: `Reading History (${recentlyRead.length})` },
              { id: "newsletters" as const, label: "Newsletters" },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => selectTab(t.id)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-t-lg whitespace-nowrap border-b-2 transition cursor-pointer ${
                  activeTab === t.id
                    ? "border-[#e31b23] text-[#e31b23] bg-red-50/50"
                    : "border-transparent text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* ── LEFT COLUMN (7 COLS on overview, 12 COLS when focused) ── */}
            {(activeTab === "overview" || activeTab === "news" || activeTab === "magazines") && (
            <div className={`${activeTab === "overview" ? "lg:col-span-7" : "lg:col-span-12"} space-y-6`}>
              {/* CARD: LATEST NEWS */}
              {(activeTab === "overview" || activeTab === "news") && (
              <section className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6">
                <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-5">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#e31b23] animate-pulse" />
                    <h2 className="font-sans text-[16px] font-semibold text-slate-900 tracking-normal">
                      Latest News
                    </h2>
                  </div>
                  <Link
                    to="/breaking-news"
                    className="text-xs font-bold text-red-600 hover:text-red-700 flex items-center gap-1 group"
                  >
                    See All <ChevronRight size={13} className="group-hover:translate-x-0.5 transition" />
                  </Link>
                </div>

                {/* News Grid (1 Featured + 3 Compact from DB / Oct-Nov 2026 Edition) */}
                {(() => {
                  const feed =
                    latestStories.length > 0
                      ? latestStories.map((s) => ({
                          title: s.title,
                          dek: s.subheadline,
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
                      : nov2026EditionArticles.slice(0, 4).map((s) => ({
                          title: s.title,
                          dek: s.dek,
                          image: s.image,
                          readTime: s.readTime || "4 min read",
                          date: s.publishedAt || "Nov 2026",
                          path: `/article/${s.id}`,
                        }));
                  const hero = feed[0];
                  const side = feed.slice(1, 4);
                  if (!hero) return null;

                  return (
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-5">
                      {/* Big Featured Story (7 cols) */}
                      <div className="sm:col-span-7 group">
                        <Link to={hero.path} className="block overflow-hidden rounded-sm bg-gray-50 border border-gray-200">
                          <div className="relative aspect-[16/10] overflow-hidden">
                            <img
                              src={hero.image}
                              alt={hero.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                            />
                            <span className="absolute top-2.5 left-2.5 bg-[#e31b23] text-white text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-sm shadow">
                              Top Story
                            </span>
                          </div>
                          <div className="p-3.5">
                            <h3 className="font-sans font-semibold text-gray-900 text-[16px] leading-snug group-hover:text-red-600 transition line-clamp-2">
                              {hero.title}
                            </h3>
                            <p className="text-xs text-gray-600 mt-1.5 line-clamp-2 leading-relaxed">
                              {hero.dek}
                            </p>
                            <span className="text-[11px] text-gray-400 mt-2 block font-medium">
                              {hero.readTime} &bull; {hero.date}
                            </span>
                          </div>
                        </Link>
                      </div>

                      {/* 3 Compact Stacking Stories (5 cols) */}
                      <div className="sm:col-span-5 flex flex-col justify-between gap-3">
                        {side.map((item) => (
                          <Link
                            key={item.path}
                            to={item.path}
                            className="group flex items-center gap-3 p-2 rounded-sm hover:bg-gray-50 transition border border-transparent hover:border-gray-200"
                          >
                            <img
                              src={item.image}
                              alt={item.title}
                              className="w-14 h-14 rounded-sm object-cover shrink-0"
                            />
                            <div className="min-w-0">
                              <h4 className="font-sans font-semibold text-[13.5px] text-gray-900 leading-snug group-hover:text-red-600 transition line-clamp-2">
                                {item.title}
                              </h4>
                              <span className="text-[10.5px] text-gray-400 mt-1 block">
                                {item.readTime}
                              </span>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  );
                })()}
              </section>
              )}

              {/* CARD: YOUR MAGAZINES (Horizontal Cover Capsules) */}
              {(activeTab === "overview" || activeTab === "magazines") && (
              <section className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6">
                <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-5">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#e31b23]" />
                    <h2 className="font-sans text-[16px] font-semibold text-slate-900 tracking-normal">
                      Your Magazines
                    </h2>
                  </div>
                  <Link
                    to="/magazine"
                    className="text-xs font-bold text-red-600 hover:text-red-700 flex items-center gap-1 group"
                  >
                    Explore All <ChevronRight size={13} className="group-hover:translate-x-0.5 transition" />
                  </Link>
                </div>

                <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                  {MAGAZINE_CATEGORIES.map((cat) => (
                    <Link
                      key={cat.name}
                      to={cat.path}
                      className="group flex flex-col items-center text-center"
                    >
                      <div className="relative aspect-square w-full rounded-xl overflow-hidden border border-slate-200 shadow-sm group-hover:border-red-500 group-hover:shadow-md transition">
                        <img
                          src={cat.image}
                          alt={cat.name}
                          className="w-full h-full object-cover group-hover:scale-108 transition duration-300"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                        <span className="absolute bottom-1.5 inset-x-1 text-[11px] font-bold text-white tracking-wide truncate">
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
              <section className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6">
                <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
                  <div>
                    <h2 className="font-sans text-[16px] font-semibold text-slate-900 tracking-normal">
                      Executive Intelligence Reports
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Full-length research briefings available for immediate PDF download
                    </p>
                  </div>
                  <Link
                    to="/magazine"
                    className="text-xs font-bold text-red-600 hover:text-red-700 flex items-center gap-1 shrink-0"
                  >
                    All Briefings &rarr;
                  </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 mt-3">
                  {DASHBOARD_REPORTS.map((rep) => (
                    <div
                      key={rep.title}
                      className="border border-slate-200 rounded-xl p-3.5 flex flex-col justify-between hover:border-red-300 hover:shadow-sm transition bg-slate-50/50"
                    >
                      <div>
                        <div className="flex items-center justify-between text-[10.5px] font-bold text-red-600 uppercase tracking-wider mb-1">
                          <span>{rep.category}</span>
                          <span className="text-slate-400 font-normal">{rep.pages} pages</span>
                        </div>
                        <h4 className="font-sans font-semibold text-slate-900 text-[13.5px] leading-snug line-clamp-2">
                          {rep.title}
                        </h4>
                      </div>
                      <button
                        type="button"
                        onClick={() => downloadExecutiveReport(rep.title)}
                        className="mt-2.5 inline-flex items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-red-600 transition cursor-pointer"
                      >
                        <Download size={12} /> Download PDF Briefing
                      </button>
                    </div>
                  ))}
                </div>
              </section>
              )}
            </div>
            )}

            {/* ── RIGHT COLUMN (5 COLS on overview, 12 COLS when focused) ── */}
            {(activeTab === "overview" || activeTab === "saved" || activeTab === "history" || activeTab === "newsletters") && (
            <div className={`${activeTab === "overview" ? "lg:col-span-5" : "lg:col-span-12"} space-y-6`}>
              {/* CARD: READING ACTIVITY (with Donut gauge & sparkline) */}
              {(activeTab === "overview" || activeTab === "history") && (
              <section id="reading-activity-section" className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6">
                <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-5">
                  <h2 className="font-sans text-[16px] font-semibold text-slate-900 tracking-normal">
                    Your Reading Activity
                  </h2>
                  <div className="relative">
                    <select
                      value={timeFilter}
                      onChange={(e) => setTimeFilter(e.target.value)}
                      className="text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 border border-transparent rounded-lg px-2.5 py-1 outline-none cursor-pointer"
                    >
                      <option value="This Month">This Month</option>
                      <option value="Last Month">Last Month</option>
                      <option value="This Year">This Year</option>
                    </select>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  {/* SVG Circular Donut Chart */}
                  <div className="relative w-28 h-28 shrink-0 flex items-center justify-center">
                    <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                      {/* Background circle */}
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        fill="transparent"
                        stroke="#f1f5f9"
                        strokeWidth="10"
                      />
                      {/* Foreground Progress arc */}
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        fill="transparent"
                        stroke="#e31b23"
                        strokeWidth="10"
                        strokeDasharray="251.2"
                        strokeDashoffset={251.2 - (251.2 * goalPercent) / 100}
                        strokeLinecap="round"
                        className="transition-all duration-1000 ease-out"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                      <span className="font-bold text-xl text-slate-900 leading-none">
                        {goalPercent}%
                      </span>
                      <span className="text-[9px] text-slate-400 font-semibold uppercase tracking-wider mt-0.5">
                        Reading Goal
                      </span>
                    </div>
                  </div>

                  {/* Metrics & Sparkline Trend */}
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-bold text-slate-900">
                      {currentReadCount} / {readGoalTotal} Articles read
                    </div>
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600 mt-0.5">
                      <ArrowUpRight size={14} />
                      <span>{trendLabel}</span>
                    </div>

                    {/* Smooth Sparkline trend curve */}
                    <div className="mt-3 h-10 w-full">
                      <svg className="w-full h-full overflow-visible" viewBox="0 0 120 40">
                        <defs>
                          <linearGradient id="sparklineGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#e31b23" stopOpacity="0.25" />
                            <stop offset="100%" stopColor="#e31b23" stopOpacity="0" />
                          </linearGradient>
                        </defs>
                        <path
                          d="M0,35 Q20,30 40,22 T80,18 T120,8 L120,40 L0,40 Z"
                          fill="url(#sparklineGrad)"
                        />
                        <path
                          d="M0,35 Q20,30 40,22 T80,18 T120,8"
                          fill="none"
                          stroke="#e31b23"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                        />
                        <circle cx="120" cy="8" r="3.5" fill="#e31b23" className="animate-pulse" />
                      </svg>
                    </div>
                  </div>
                </div>
              </section>
              )}

              {/* CARD: RECENT READING HISTORY (FROM DATABASE) */}
              {activeTab === "history" && (
              <section id="reading-history-section" className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6">
                <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
                  <div className="flex items-center gap-2">
                    <Clock size={17} className="text-[#e31b23]" />
                    <h2 className="font-sans text-[16px] font-semibold text-slate-900 tracking-normal">
                      Reading History
                    </h2>
                    {recentlyRead.length > 0 && (
                      <span className="bg-slate-100 text-slate-700 text-[11px] font-bold px-2 py-0.5 rounded-full">
                        {recentlyRead.length}
                      </span>
                    )}
                  </div>
                  {recentlyRead.length > 0 && (
                    <button
                      type="button"
                      onClick={handleClearHistory}
                      className="text-xs font-semibold text-slate-400 hover:text-red-600 flex items-center gap-1 transition cursor-pointer"
                      title="Clear reading history from database"
                    >
                      <Trash2 size={12} /> Clear History
                    </button>
                  )}
                </div>

                {recentlyRead.length === 0 ? (
                  <div className="text-center py-6 px-4">
                    <BookOpen size={28} className="mx-auto text-slate-300 mb-2" />
                    <p className="text-xs text-slate-500 font-medium">
                      No reading history recorded yet.
                    </p>
                    <p className="text-[11px] text-slate-400 mt-1">
                      Articles you open across World, Tech, and Markets will automatically sync here.
                    </p>
                    <Link
                      to="/breaking-news"
                      className="inline-block mt-3 text-xs font-bold text-red-600 hover:text-red-700"
                    >
                      Explore Latest Stories &rarr;
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {recentlyRead.slice(0, 5).map((item, idx) => (
                      <Link
                        key={`${item.path}-${idx}`}
                        to={item.path}
                        className="group flex items-center justify-between gap-3 p-2.5 rounded-xl border border-slate-100 hover:border-slate-300 hover:bg-slate-50 transition"
                      >
                        <img
                          src={getArticleThumbnail(item.title, item.category)}
                          alt={item.title}
                          className="w-12 h-12 rounded-lg object-cover shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2 mb-0.5">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-red-600 truncate max-w-[130px]">
                              {item.category || "General"}
                            </span>
                            <span className="text-slate-300">&bull;</span>
                            <span className="text-[10px] text-slate-400">
                              {formatReadTime(item.read_at)}
                            </span>
                          </div>
                          <h4 className="font-sans font-semibold text-[13.5px] text-slate-900 leading-snug group-hover:text-red-600 transition line-clamp-2">
                            {item.title}
                          </h4>
                        </div>
                        <ArrowUpRight size={14} className="text-slate-300 group-hover:text-red-600 shrink-0 transition" />
                      </Link>
                    ))}
                  </div>
                )}
              </section>
              )}

              {/* CARD: SAVED ARTICLES */}
              {activeTab === "saved" && (
              <section id="saved-articles-section" className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6">
                <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
                  <div className="flex items-center gap-2">
                    <Bookmark size={17} className="text-[#e31b23]" />
                    <h2 className="font-sans text-[16px] font-semibold text-slate-900 tracking-normal">
                      Saved Articles
                    </h2>
                    {savedArticles.length > 0 && (
                      <span className="bg-amber-100 text-amber-800 text-[11px] font-bold px-2 py-0.5 rounded-full">
                        {savedArticles.length}
                      </span>
                    )}
                  </div>
                  <Link
                    to="/featured"
                    className="text-xs font-bold text-red-600 hover:text-red-700 flex items-center gap-1 group"
                  >
                    Browse <ChevronRight size={13} className="group-hover:translate-x-0.5 transition" />
                  </Link>
                </div>

                {savedArticles.length === 0 ? (
                  <div className="text-center py-6 px-4">
                    <Bookmark size={28} className="mx-auto text-slate-300 mb-2" />
                    <p className="text-xs text-slate-500 font-medium">
                      You haven't saved any articles yet.
                    </p>
                    <p className="text-[11px] text-slate-400 mt-1">
                      Click the bookmark button on any story to save it for offline reading.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {savedArticles.map((a) => (
                      <div
                        key={`${a.path}|${a.title}`}
                        className="group flex items-center justify-between gap-3 p-2.5 rounded-xl border border-slate-100 hover:border-slate-300 hover:bg-slate-50 transition"
                      >
                        <Link to={a.path} className="flex items-center gap-3 min-w-0 flex-1">
                          <img
                            src={getArticleThumbnail(a.title, a.category)}
                            alt={a.title}
                            className="w-14 h-14 rounded-lg object-cover shrink-0"
                          />
                          <div className="min-w-0 flex-1">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-red-600 block mb-0.5">
                              {a.category || "Editorial"}
                            </span>
                            <h4 className="font-sans font-semibold text-[13.5px] text-slate-900 leading-snug group-hover:text-red-600 transition line-clamp-2">
                              {a.title}
                            </h4>
                            <span className="text-[10.5px] text-slate-400 mt-1 block">
                              {a.saved_at ? (a.saved_at.includes("T") ? new Date(a.saved_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : a.saved_at) : "Saved"}
                            </span>
                          </div>
                        </Link>
                        <button
                          type="button"
                          onClick={(e) => handleUnsave(e, a.path)}
                          title="Remove from saved articles"
                          className="p-1.5 text-slate-300 hover:text-red-600 transition cursor-pointer"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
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
                  <Link
                    to="/dashboard/notifications"
                    className="text-xs font-bold text-red-600 hover:text-red-700 flex items-center gap-1 group"
                  >
                    Manage All <ChevronRight size={13} className="group-hover:translate-x-0.5 transition" />
                  </Link>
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

              {/* CARD: ACCOUNT QUICK LINKS (2x2 Grid) */}
              {activeTab === "overview" && (
              <>
              <section className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6">
                <div className="flex items-center gap-2 pb-4 border-b border-slate-100 mb-4">
                  <Settings size={17} className="text-slate-600" />
                  <h2 className="font-sans text-[16px] font-semibold text-slate-900 tracking-normal">
                    Account Quick Links
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <Link
                    to="/dashboard/profile"
                    className="p-3 rounded-xl border border-slate-200/90 hover:border-slate-900 hover:bg-slate-50 transition flex items-center gap-2.5 text-xs font-semibold text-slate-800"
                  >
                    <User size={15} className="text-slate-500 shrink-0" />
                    <span className="truncate">Edit Profile</span>
                  </Link>

                  <Link
                    to="/dashboard/notifications"
                    className="p-3 rounded-xl border border-slate-200/90 hover:border-slate-900 hover:bg-slate-50 transition flex items-center gap-2.5 text-xs font-semibold text-slate-800"
                  >
                    <Bell size={15} className="text-slate-500 shrink-0" />
                    <span className="truncate">Notification Settings</span>
                  </Link>

                  <Link
                    to="/premium"
                    className="p-3 rounded-xl border border-slate-200/90 hover:border-slate-900 hover:bg-slate-50 transition flex items-center gap-2.5 text-xs font-semibold text-slate-800"
                  >
                    <CreditCard size={15} className="text-slate-500 shrink-0" />
                    <span className="truncate">Manage Subscription</span>
                  </Link>

                  <Link
                    to="/dashboard/privacy"
                    className="p-3 rounded-xl border border-slate-200/90 hover:border-slate-900 hover:bg-slate-50 transition flex items-center gap-2.5 text-xs font-semibold text-slate-800"
                  >
                    <Shield size={15} className="text-slate-500 shrink-0" />
                    <span className="truncate">Privacy &amp; Security</span>
                  </Link>
                </div>
              </section>

              {/* CARD: MOBILE & DESKTOP APP CONNECT (PWA) */}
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
              </>
              )}
            </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
