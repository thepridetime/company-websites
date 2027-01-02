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
  Menu,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { searchIndex } from "../data/searchIndex";
import { AccountDrawer } from "./AccountDrawer";

const SERIF = "'Playfair Display', Georgia, 'Times New Roman', serif";

interface NavDropdownItem {
  label: string;
  path: string;
}

interface SubNavItem {
  id: string;
  label: string;
  path: string;
  matchPaths: string[];
  children?: NavDropdownItem[];
}

const SUB_NAV_ITEMS: SubNavItem[] = [
  {
    id: "business",
    label: "Business",
    path: "/business-news",
    matchPaths: ["/", "/business-news", "/finance", "/mergers-acquisitions", "/international-news"],
    children: [
      { label: "Business News", path: "/business-news" },
      { label: "Finance", path: "/finance" },
      { label: "Mergers & Acquisitions", path: "/mergers-acquisitions" },
      { label: "International Business", path: "/international-news" },
    ],
  },
  {
    id: "markets",
    label: "Markets",
    path: "/markets",
    matchPaths: ["/markets", "/energy", "/supply-chain"],
    children: [
      { label: "Markets Overview", path: "/markets" },
      { label: "Energy & Commodities", path: "/energy" },
      { label: "Supply Chain", path: "/supply-chain" },
    ],
  },
  {
    id: "technology",
    label: "Technology",
    path: "/technology",
    matchPaths: ["/technology", "/cybersecurity", "/software", "/it"],
    children: [
      { label: "Tech News", path: "/technology" },
      { label: "Cybersecurity", path: "/cybersecurity" },
      { label: "Software", path: "/software" },
      { label: "IT & Cloud", path: "/it" },
    ],
  },
  {
    id: "innovation",
    label: "Innovation",
    path: "/innovation",
    matchPaths: ["/innovation", "/startup-success", "/smart-cities", "/science"],
    children: [
      { label: "Innovation", path: "/innovation" },
      { label: "Startup Success", path: "/startup-success" },
      { label: "Smart Cities", path: "/smart-cities" },
      { label: "Science", path: "/science" },
    ],
  },
  {
    id: "leadership",
    label: "Leadership",
    path: "/ceospotlight",
    matchPaths: ["/ceospotlight", "/leadership-governance", "/leadership"],
  },
  {
    id: "magazine",
    label: "Magazine",
    path: "/magazine",
    matchPaths: ["/magazine"],
  },
  {
    id: "more",
    label: "More",
    path: "/cover-stories",
    matchPaths: ["/cover-stories", "/healthcare", "/manufacturing", "/books-and-media"],
    children: [
      { label: "Cover Stories", path: "/cover-stories" },
      { label: "Healthcare", path: "/healthcare" },
      { label: "Manufacturing", path: "/manufacturing" },
      { label: "Books & Media", path: "/books-and-media" },
    ],
  },
];

export function Header() {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [dropdownLeft, setDropdownLeft] = useState<number>(0);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [accountDrawerOpen, setAccountDrawerOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();
  const { isSignedIn, user, signOut } = useAuth();
  const isPremium = user?.tier === "premium";

  const headerRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const activeDropdownItem = useMemo(
    () => SUB_NAV_ITEMS.find((item) => item.id === openDropdown && item.children?.length),
    [openDropdown]
  );

  const handleToggleDropdown = (id: string, buttonEl: HTMLButtonElement) => {
    if (openDropdown === id) {
      setOpenDropdown(null);
      return;
    }
    if (navRef.current) {
      const navRect = navRef.current.getBoundingClientRect();
      const btnRect = buttonEl.getBoundingClientRect();
      const rawLeft = btnRect.left - navRect.left;
      const clampedLeft = Math.max(12, Math.min(rawLeft, navRect.width - 236));
      setDropdownLeft(clampedLeft);
    }
    setOpenDropdown(id);
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
        setUserMenuOpen(false);
        setSearchOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    setOpenDropdown(null);
    setUserMenuOpen(false);
    setSearchOpen(false);
    setMobileMenuOpen(false);
    setSearchQuery("");
  }, [location.pathname]);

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
    setSearchOpen(false);
    navigate(`/search?q=${encodeURIComponent(q)}`);
  };

  const handleSignOut = async () => {
    await signOut();
    setUserMenuOpen(false);
    navigate("/login", { replace: true });
  };

  return (
    <header ref={headerRef} className="w-full sticky top-0 z-50 bg-white shadow-xs">
      {/* ROW 1: COMPACT BLACK MASTHEAD (64px) */}
      <div className="w-full bg-black text-white h-[64px]">
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-full grid grid-cols-[1fr_auto_1fr] items-center">
          {/* Left: Hamburger Menu Icon */}
          <div className="flex items-center justify-start">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen((prev) => !prev);
                setOpenDropdown(null);
                setSearchOpen(false);
              }}
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
              className="inline-flex items-center justify-center p-1.5 text-white hover:text-[#ED1C24] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X size={21} strokeWidth={2} /> : <Menu size={21} strokeWidth={2} />}
            </button>
          </div>

          {/* Center: THE PRIDE TIMES™ */}
          <Link to="/" className="flex items-start justify-center select-none">
            <span
              className="text-[26px] sm:text-[36px] md:text-[42px] font-extrabold leading-none tracking-[-0.02em] whitespace-nowrap"
              style={{ fontFamily: SERIF }}
            >
              <span className="text-white">THE </span>
              <span className="text-[#ED1C24]">PRIDE </span>
              <span className="text-white">TIMES</span>
            </span>
            <span className="ml-0.5 mt-0.5 text-[10px] font-sans font-semibold text-white/85 leading-none">
              TM
            </span>
          </Link>

          {/* Right: Search Icon | Subscribe (or Account) */}
          <div className="flex items-center justify-end">
            <button
              type="button"
              onClick={() => {
                setSearchOpen((prev) => !prev);
                setOpenDropdown(null);
              }}
              aria-label="Search articles"
              aria-expanded={searchOpen}
              className="inline-flex items-center justify-center p-1.5 text-white hover:text-[#ED1C24] transition-colors cursor-pointer"
            >
              <Search size={19} strokeWidth={2} />
            </button>

            <span className="mx-3.5 sm:mx-4 h-5 w-px bg-white/35" aria-hidden="true" />

            {isSignedIn ? (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setUserMenuOpen((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 rounded-[3px] bg-white/10 px-2.5 py-1 text-xs font-semibold text-white hover:bg-white/20 transition-colors cursor-pointer"
                  aria-label="Account"
                  aria-expanded={userMenuOpen}
                >
                  {isPremium ? <Crown size={12} className="text-yellow-400" /> : <User size={12} />}
                  <span className="hidden sm:inline">{user?.name?.split(" ")[0] || "Account"}</span>
                </button>

                {userMenuOpen && (
                  <div className="absolute right-0 top-full mt-2 w-56 bg-white border border-gray-200 rounded shadow-xl z-[120] text-gray-900">
                    <div className="px-4 py-3 border-b border-gray-100">
                      <p className="text-sm font-semibold text-gray-900">{user?.name}</p>
                      <p className="text-xs text-gray-500 truncate">{user?.email}</p>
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
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-2.5 px-4 py-2 text-sm font-medium text-gray-800 hover:bg-gray-50"
                      >
                        <User size={15} className="text-gray-500" />
                        My Dashboard
                      </Link>
                      <Link
                        to="/magazine"
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-2.5 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                      >
                        <BookOpen size={15} className="text-gray-400" />
                        Digital Magazine
                      </Link>
                      <button
                        type="button"
                        onClick={handleSignOut}
                        className="flex items-center gap-2.5 px-4 py-2 text-sm text-red-600 hover:bg-gray-50 w-full text-left border-t border-gray-100 mt-1"
                      >
                        <LogOut size={15} />
                        Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link
                to="/signup"
                className="inline-flex items-center justify-center rounded-[3px] bg-[#DC141C] hover:bg-[#B91C1C] px-5 py-2 text-[13px] font-bold tracking-wide text-white transition-colors whitespace-nowrap"
              >
                Subscribe
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* ROW 2: WHITE CENTERED SUB-NAV (46px) */}
      <nav
        ref={navRef}
        aria-label="Primary sections"
        className="relative w-full bg-white h-[46px] border-b border-[#E5E7EB]"
      >
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-start sm:justify-center flex-nowrap overflow-x-auto no-scrollbar">
          {SUB_NAV_ITEMS.map((item, idx) => {
            const isActive = item.matchPaths.includes(location.pathname);
            const hasChildren = Boolean(item.children && item.children.length > 0);
            const isDropOpen = openDropdown === item.id;

            return (
              <div key={item.id} className="flex items-center h-full shrink-0">
                {idx > 0 && (
                  <span className="h-3.5 w-px bg-gray-300 mx-5 sm:mx-7" aria-hidden="true" />
                )}

                {hasChildren ? (
                  <button
                    type="button"
                    onClick={(e) => handleToggleDropdown(item.id, e.currentTarget)}
                    aria-expanded={isDropOpen}
                    className={`relative h-full inline-flex items-center gap-2 px-1.5 text-[13.5px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      isActive || isDropOpen
                        ? "text-[#111111] border-b-[2.5px] border-[#B91C1C]"
                        : "text-[#111111] hover:text-[#B91C1C] border-b-[2.5px] border-transparent"
                    }`}
                    style={{ fontFamily: SERIF }}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      size={11}
                      className={`text-gray-600 transition-transform ${
                        isDropOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                ) : (
                  <Link
                    to={item.path}
                    className={`relative h-full inline-flex items-center px-1.5 text-[13.5px] font-semibold transition-colors whitespace-nowrap ${
                      isActive
                        ? "text-[#111111] border-b-[2.5px] border-[#B91C1C]"
                        : "text-[#111111] hover:text-[#B91C1C] border-b-[2.5px] border-transparent"
                    }`}
                    style={{ fontFamily: SERIF }}
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            );
          })}
        </div>

        {/* Rendered outside overflow-x-auto so the dropdown is never clipped */}
        {activeDropdownItem?.children && (
          <div
            style={{ left: `${dropdownLeft}px` }}
            className="absolute top-full mt-0 w-56 bg-white border border-gray-200 shadow-xl z-[110] py-1.5"
          >
            {activeDropdownItem.children.map((child) => (
              <Link
                key={child.path}
                to={child.path}
                onClick={() => setOpenDropdown(null)}
                className={`block px-4 py-2 text-[13px] transition-colors ${
                  location.pathname === child.path
                    ? "font-bold text-[#ED1C24] bg-red-50/50"
                    : "text-gray-800 hover:bg-gray-50 hover:text-[#ED1C24]"
                }`}
              >
                {child.label}
              </Link>
            ))}
          </div>
        )}
      </nav>

      {/* EXPANDABLE SEARCH BAR */}
      {searchOpen && (
        <div className="w-full bg-white border-b border-gray-200 shadow-md relative z-[95]">
          <div className="pt-container py-2.5 flex items-center gap-3">
            <Search size={16} className="text-gray-400 shrink-0" />
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles, topics, companies..."
              aria-label="Search articles"
              className="flex-1 bg-transparent text-sm text-gray-900 placeholder:text-gray-400 outline-none border-none"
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
                className="p-1 text-gray-400 hover:text-black"
                aria-label="Clear search"
              >
                <X size={14} />
              </button>
            )}
            <button
              type="button"
              onClick={runFullSearch}
              className="bg-black text-white px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider hover:bg-[#ED1C24] transition-colors"
            >
              Search
            </button>
          </div>

          {searchQuery.trim() && (
            <div className="border-t border-gray-100 bg-white">
              <div className="pt-container">
                {searchResults.length > 0 ? (
                  <>
                    {searchResults.map((item) => (
                      <Link
                        key={item.id}
                        to={item.link}
                        onClick={() => {
                          setSearchQuery("");
                          setSearchOpen(false);
                        }}
                        className="flex flex-col gap-0.5 py-2.5 border-b border-gray-100 last:border-b-0 hover:bg-gray-50"
                      >
                        <span className="text-[10px] font-bold text-[#ED1C24] uppercase tracking-wider">
                          {item.category}
                        </span>
                        <span className="text-sm font-medium text-gray-900 line-clamp-1">
                          {item.title}
                        </span>
                      </Link>
                    ))}
                    <button
                      type="button"
                      onClick={runFullSearch}
                      className="block w-full text-left py-2.5 text-xs font-bold text-[#ED1C24] uppercase tracking-wider hover:underline"
                    >
                      See all results for "{searchQuery.trim()}" →
                    </button>
                  </>
                ) : (
                  <div className="py-3 text-sm text-gray-500">
                    No results found for "{searchQuery.trim()}"
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* HAMBURGER NAVIGATION DRAWER */}
      {mobileMenuOpen && (
        <div className="w-full bg-white border-b border-gray-200 shadow-lg relative z-[95]">
          <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-4 grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-4">
            {SUB_NAV_ITEMS.map((item) => (
              <div key={item.id}>
                <Link
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-sm font-bold text-gray-900 hover:text-[#ED1C24] mb-1.5"
                  style={{ fontFamily: SERIF }}
                >
                  {item.label}
                </Link>
                {item.children && (
                  <div className="space-y-1">
                    {item.children.map((child) => (
                      <Link
                        key={child.path}
                        to={child.path}
                        onClick={() => setMobileMenuOpen(false)}
                        className="block text-xs text-gray-600 hover:text-[#ED1C24]"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      <AccountDrawer open={accountDrawerOpen} onClose={() => setAccountDrawerOpen(false)} />
    </header>
  );
}
