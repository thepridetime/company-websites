import { useState, useEffect, useMemo, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import {
  Search,
  X,
  User,
  ChevronDown,
  Crown,
  LogOut,
  BookOpen,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { searchIndex } from "../data/searchIndex";
import { AppInstallPrompt } from "./common/AppInstallPrompt";
import { AccountDrawer } from "./AccountDrawer";

/* Tagline font (loaded in index.html). */
const SERIF = "'Playfair Display', Georgia, 'Times New Roman', serif";

/* =========================================================
   PRIMARY NAVIGATION
========================================================= */

const primaryNav = [
  { label: "Markets", path: "/markets" },
  { label: "Business News", path: "/business-news" },
  { label: "International Business", path: "/international-news" },
  { label: "Startup Success", path: "/startup-success" },
  { label: "CEO Spotlight", path: "/ceospotlight" },
  { label: "Magazines", path: "/magazine" },
  { label: "Innovation", path: "/innovation" },
  { label: "Dashboard", path: "/dashboard" },
];

const editions = [
  "Asia Edition",
  "Americas Edition",
  "Europe Edition",
  "India Edition",
];

/* =========================================================
   HEADER
========================================================= */

export function Header() {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [accountDrawerOpen, setAccountDrawerOpen] = useState(false);
  const [editionOpen, setEditionOpen] = useState(false);
  const [edition, setEdition] = useState("Asia Edition");

  const location = useLocation();
  const navigate = useNavigate();

  const { isSignedIn, user, signOut } = useAuth();

  const isPremium = user?.tier === "premium";

  const desktopSearchRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  /* Close the edition dropdown automatically. */
  useEffect(() => {
    if (!editionOpen) return;
    const timer = setTimeout(() => setEditionOpen(false), 5000);
    return () => clearTimeout(timer);
  }, [editionOpen]);

  /* Close the desktop search results when clicking outside. */
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        desktopSearchRef.current &&
        !desktopSearchRef.current.contains(e.target as Node)
      ) {
        setSearchFocused(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  /* Close menus when the route changes. */
  useEffect(() => {
    setUserMenuOpen(false);
    setEditionOpen(false);
    setSearchOpen(false);
    setSearchFocused(false);
    setSearchQuery("");
  }, [location.pathname]);

  /* Focus the mobile search input when it opens. */
  useEffect(() => {
    if (searchOpen) searchInputRef.current?.focus();
  }, [searchOpen]);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];

    return searchIndex
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          item.excerpt.toLowerCase().includes(q)
      )
      .slice(0, 6);
  }, [searchQuery]);

  const runFullSearch = () => {
    const q = searchQuery.trim();
    if (!q) return;
    setSearchFocused(false);
    navigate(`/search?q=${encodeURIComponent(q)}`);
  };

  const handleSignOut = async () => {
    await signOut();
    setUserMenuOpen(false);
    navigate("/login", { replace: true });
  };

  /* Results list shared by the desktop dropdown and the mobile row. */
  const searchResultsContent =
    searchResults.length > 0 ? (
      <>
        {searchResults.map((item) => (
          <Link
            key={item.id}
            to={item.link}
            onClick={() => {
              setSearchQuery("");
              setSearchFocused(false);
            }}
            className="flex flex-col gap-1 px-4 py-3 border-b border-gray-100 last:border-b-0 hover:bg-gray-50 transition-colors"
          >
            <span className="text-[10px] font-bold text-red-600 uppercase tracking-[0.12em]">
              {item.category}
            </span>
            <span className="text-sm font-medium text-gray-900 leading-[1.35] line-clamp-2">
              {item.title}
            </span>
          </Link>
        ))}

        <button
          type="button"
          onClick={runFullSearch}
          className="block w-full text-left px-4 py-3 text-xs font-semibold text-red-600 uppercase tracking-wide hover:bg-gray-50 transition-colors"
        >
          See all results for "{searchQuery.trim()}"
        </button>
      </>
    ) : (
      <div className="px-4 py-4 text-sm text-gray-500">
        No results found for "{searchQuery.trim()}"
      </div>
    );

  /* =========================================================
     RENDER
  ========================================================= */

  return (
    <header className="w-full bg-white sticky top-0 z-50 shadow-xs">
      {/* =====================================================
          BLACK PRIMARY NAVIGATION
      ===================================================== */}

      <div className="pt-top-nav hidden lg:block">
        <div className="pt-container h-full flex items-center justify-between">
          <nav className="flex items-center gap-6 h-full">
            {/* Live TV */}
            <a
              href="https://www.youtube.com/@vmpridetimes"
              target="_blank"
              rel="noopener noreferrer"
              className="pt-focusable flex items-center gap-2"
            >
              <span className="relative flex h-2.5 w-2.5 flex-shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-600" />
              </span>
              Live TV
            </a>

            {/* Primary Navigation */}
            {primaryNav
              .filter((item) => item.path !== "/dashboard" || isSignedIn)
              .map((item) => (
                <Link
                  key={item.label}
                  to={item.path}
                  className={`pt-focusable ${location.pathname === item.path ? "active" : ""
                    }`}
                >
                  {item.label}
                </Link>
              ))}
          </nav>

          {/* Right side of the black bar */}
          <div className="hidden lg:flex items-center gap-4">
            <Link
              to="/magazine"
              className="pt-focusable flex items-center gap-1"
            >
              <BookOpen size={12} />
              Digital Edition
            </Link>

            {isSignedIn && (
              <Link
                to="/dashboard"
                className="pt-focusable flex items-center gap-1 font-semibold text-white hover:text-red-400"
              >
                {isPremium ? (
                  <Crown size={10} className="text-yellow-400" />
                ) : (
                  <User size={11} />
                )}
                <span>{user?.name?.split(" ")[0] || "Dashboard"}</span>
              </Link>
            )}

            {/* Edition selector */}
            <div className="relative">
              <button
                className="pt-edition-btn flex items-center gap-1"
                onClick={() => setEditionOpen(!editionOpen)}
                aria-expanded={editionOpen}
              >
                {edition}
                <ChevronDown size={11} />
              </button>

              {editionOpen && (
                <div className="absolute right-0 top-full mt-0 w-44 bg-black border border-gray-800 shadow-lg z-[100] py-1">
                  {editions.map((item) => (
                    <button
                      key={item}
                      onClick={() => {
                        setEdition(item);
                        setEditionOpen(false);
                      }}
                      className="block w-full text-left px-4 py-2 text-xs text-white hover:bg-gray-900 hover:text-red-500 transition-colors"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================
          BRAND HEADER
      ===================================================== */}

      <div className="pt-brand-header relative overflow-hidden">
        {/* World map (file lives in /public/world-map.svg) */}
        <img
          src="/world-map.svg"
          alt=""
          aria-hidden="true"
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            height: "100%",
            width: "70%",
            objectFit: "cover",
            objectPosition: "center",
            opacity: 0.11,
            pointerEvents: "none",
            zIndex: 0,
          }}
        />

        <div className="pt-container relative min-w-0 flex items-center justify-between gap-3 py-5 sm:py-6">
          {/* =================================================
              LOGO + TAGLINE (tagline sits beside the logo)
          ================================================= */}

          <div className="flex items-center min-w-0 flex-shrink">
            <Link to="/" className="flex items-center min-w-0 flex-shrink">
              <div className="block min-w-0">
                <div
                  className="pt-logo !text-[17px] sm:!text-[38px] lg:!text-[46px] xl:!text-[52px] whitespace-nowrap"
                  style={{
                    fontFamily: "'Playfair Display', Georgia, serif",
                    fontWeight: 800,
                    letterSpacing: "-0.02em",
                  }}
                >
                  THE <span className="pt-logo-accent">PRIDE</span> TIMES
                </div>

                <div
                  className="pt-tagline block uppercase mt-1 truncate"
                  style={{
                    fontFamily: "'DM Sans', system-ui, sans-serif",
                    fontWeight: 500,
                    fontSize: 14,
                    letterSpacing: "0.14em",
                  }}
                >
                  The Global Voice of Innovation, Leadership &amp; Success
                </div>
              </div>
            </Link>

            {/* Tagline with one short divider line (wide screens only) */}
            <div
              className="hidden xl:flex"
              style={{
                alignItems: "center",
                marginLeft: 260,
                flexShrink: 0,
              }}
            >
              <span
                style={{
                  display: "block",
                  width: 1,
                  height: 40,
                  background: "#090909",
                  marginRight: 24,
                }}
              />
              <div style={{ whiteSpace: "nowrap" }}>
                <p
                  style={{
                    fontFamily: SERIF,
                    fontStyle: "italic",
                    fontWeight: 700,
                    fontSize: 22,
                    lineHeight: 1.2,
                    color: "#111827",
                    margin: 0,
                  }}
                >
                  Global Markets.
                </p>
                <p
                  style={{
                    fontFamily: SERIF,
                    fontStyle: "italic",
                    fontWeight: 700,
                    fontSize: 22,
                    lineHeight: 1.2,
                    color: "#CC0000",
                    margin: 0,
                  }}
                >
                  Greater Perspectives.
                </p>
              </div>
            </div>
          </div>

          {/* =================================================
              RIGHT CONTROLS
          ================================================= */}

          <div className="flex items-center gap-1.5 sm:gap-3 flex-shrink-0">
            {/* Pill search (desktop) */}
            <div
              ref={desktopSearchRef}
              className="relative hidden lg:block"
              style={{ width: 240 }}
            >
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") runFullSearch();
                  if (e.key === "Escape") {
                    setSearchQuery("");
                    setSearchFocused(false);
                  }
                }}
                placeholder="Search articles..."
                aria-label="Search articles"
                style={{
                  width: "100%",
                  height: 44,
                  borderRadius: 9999,
                  border: "1px solid #d1d5db",
                  background: "#fff",
                  paddingLeft: 16,
                  paddingRight: 44,
                  fontSize: 14,
                  color: "#1f2937",
                  outline: "none",
                  boxSizing: "border-box",
                }}
              />

              <button
                type="button"
                onClick={runFullSearch}
                aria-label="Search"
                style={{
                  position: "absolute",
                  right: 14,
                  top: "50%",
                  transform: "translateY(-50%)",
                }}
              >
                <Search size={18} className="text-gray-800" />
              </button>

              {searchFocused && searchQuery.trim() && (
                <div className="absolute right-0 top-full mt-2 w-[420px] max-w-[90vw] bg-white border border-gray-200 rounded shadow-xl z-[200] overflow-hidden">
                  {searchResultsContent}
                </div>
              )}
            </div>

            {/* Install Desktop & Mobile App */}
            <AppInstallPrompt />

            {/* Circle search icon (below lg only) */}
            <button
              type="button"
              onClick={() => setSearchOpen(!searchOpen)}
              className="pt-account-btn flex lg:hidden items-center justify-center transition-colors hover:bg-gray-50"
              aria-label="Search"
              aria-expanded={searchOpen}
            >
              <Search size={18} className="text-gray-700" />
            </button>

            {/* User menu */}
            {isSignedIn ? (
              <div className="relative">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="pt-account-btn flex items-center justify-center transition-colors hover:bg-gray-50"
                  aria-label="Account"
                  aria-expanded={userMenuOpen}
                >
                  {user?.avatar ? (
                    <img
                      src={user.avatar}
                      alt=""
                      referrerPolicy="no-referrer"
                      className="w-full h-full rounded-full object-cover"
                    />
                  ) : (
                    <div
                      className={`w-full h-full rounded-full flex items-center justify-center text-white text-xs ${isPremium ? "bg-black" : "bg-gray-500"
                        }`}
                    >
                      {user?.name?.[0]}
                    </div>
                  )}
                </button>

                {userMenuOpen && (
                  <div className="absolute right-0 top-full mt-1 w-56 bg-white border border-gray-200 rounded shadow-lg z-[100]">
                    <div className="px-4 py-3 border-b border-gray-100">
                      <p className="text-sm font-semibold text-gray-900">
                        {user?.name}
                      </p>

                      <p className="text-xs text-gray-500 truncate">
                        {user?.email}
                      </p>

                      {isPremium ? (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-yellow-700 bg-yellow-100 px-2 py-0.5 rounded mt-1.5">
                          <Crown size={11} />
                          Premium Member
                        </span>
                      ) : (
                        <Link
                          to="/premium"
                          onClick={() => setUserMenuOpen(false)}
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-red-600 hover:underline mt-1.5"
                        >
                          Upgrade to Premium →
                        </Link>
                      )}
                    </div>

                    <div className="py-1">
                      <Link
                        to="/dashboard"
                        className="flex items-center gap-2.5 px-4 py-2.5 text-sm font-medium text-gray-800 hover:bg-gray-50 transition-colors"
                        onClick={() => setUserMenuOpen(false)}
                      >
                        <User size={15} className="text-gray-500" />
                        My Dashboard
                      </Link>

                      <Link
                        to="/dashboard/profile"
                        className="flex items-center gap-2.5 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                        onClick={() => setUserMenuOpen(false)}
                      >
                        <span className="w-4 h-4 flex items-center justify-center text-xs text-gray-400">
                          ⚙
                        </span>
                        Account Settings
                      </Link>

                      <Link
                        to="/magazine"
                        className="flex items-center gap-2.5 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                        onClick={() => setUserMenuOpen(false)}
                      >
                        <BookOpen size={15} className="text-gray-400" />
                        Digital Magazine
                      </Link>

                      <button
                        onClick={handleSignOut}
                        className="flex items-center gap-2.5 px-4 py-2 text-sm hover:bg-gray-50 transition-colors w-full text-left text-red-600 border-t border-gray-100 mt-1"
                      >
                        <LogOut size={15} />
                        Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Link
                  to="/signup"
                  className="pt-subscribe-btn hidden sm:inline-flex items-center gap-2"
                >
                  <Crown size={16} />
                  Subscribe
                </Link>

                {/* Account icon for small screens only */}
                <button
                  type="button"
                  onClick={() => setAccountDrawerOpen(true)}
                  className="pt-account-btn flex sm:hidden items-center justify-center transition-colors hover:bg-gray-50"
                  aria-label="Account"
                  title="Account & Notifications"
                >
                  <User size={19} strokeWidth={1.6} />
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* =====================================================
          FULL-WIDTH SEARCH ROW (below lg only)
      ===================================================== */}

      {searchOpen && (
        <div className="lg:hidden w-full border-t border-gray-100 border-b border-gray-200 bg-white relative">
          <div className="pt-container w-full py-2.5 sm:py-3">
            <div className="relative w-full min-w-0">
              <div className="w-full h-10 sm:h-11 border border-gray-200 rounded-md bg-white flex items-center px-3 sm:px-4 gap-2 shadow-sm focus-within:border-gray-400 focus-within:ring-1 focus-within:ring-gray-200 transition-all overflow-hidden box-border">
                <button
                  type="button"
                  onClick={() => {
                    if (searchQuery.trim()) runFullSearch();
                    else searchInputRef.current?.focus();
                  }}
                  aria-label="Search"
                  className="flex-shrink-0"
                >
                  <Search
                    size={16}
                    className="text-gray-400 hover:text-black transition-colors"
                  />
                </button>

                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search for news, topics, companies..."
                  aria-label="Search"
                  className="w-full min-w-0 h-full flex-1 bg-transparent outline-none border-none text-sm text-gray-800 placeholder:text-gray-400"
                  onKeyDown={(e) => {
                    if (e.key === "Enter") runFullSearch();
                    if (e.key === "Escape") {
                      setSearchQuery("");
                      setSearchOpen(false);
                    }
                  }}
                />

                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="flex-shrink-0 p-1 rounded-full hover:bg-gray-100 transition-colors"
                    aria-label="Clear search"
                  >
                    <X size={14} className="text-gray-400 hover:text-black" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {searchQuery.trim() && (
            <div className="absolute inset-x-0 top-full w-full bg-white border-t border-gray-200 shadow-xl z-[200] overflow-hidden">
              <div className="pt-container w-full">{searchResultsContent}</div>
            </div>
          )}
        </div>
      )}

      <AccountDrawer
        open={accountDrawerOpen}
        onClose={() => setAccountDrawerOpen(false)}
      />
    </header>
  );
}
