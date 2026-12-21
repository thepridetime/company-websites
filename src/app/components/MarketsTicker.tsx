import { Fragment, useEffect, useRef, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router";
import {
  TrendingUp,
  TrendingDown,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Menu as MenuIcon,
} from "lucide-react";

import { getQuotes } from "../../services/marketApi";
import { specialArticles } from "../data/specialArticleData";

// Markets articles are maintained in the shared specialArticle.ts data file.
const marketArticles = specialArticles.filter(
  (article) => article.section === "Markets"
);

interface TickerCard {
  symbol: string;
  value: string;
  change: number;
}

function parseChange(value: unknown): number | null {
  const parsed = Number.parseFloat(String(value ?? "").replace("%", ""));
  return Number.isFinite(parsed) ? parsed : null;
}

/* Builds /markets?tab=<Tab> so MarketsPage opens the matching tab. */
const marketTab = (tab: string) =>
  `/markets?tab=${encodeURIComponent(tab)}`;

/* A topic without its own page opens /topic/<name>. */
const t = (label: string, path = `/topic/${encodeURIComponent(label)}`) => ({ label, path });

const megaMenuColumns = [
  { title: "Home", links: [t("Top Stories"), t("Latest"), t("Trending"), t("Editor’s Picks")] },
  { title: "World", links: [
    t("Global News", "/international-news"), t("Politics"), t("Geopolitics", "/world"),
    t("Regions"), t("Climate"), t("ESG", "/sustainability-esg"),
    t("White House Watch", "/white-house-watch"),
  ] },
  { title: "Business", links: [
    t("Business News", "/business-news"), t("Global Economy", marketTab("Global Economy and Finance")),
    t("Markets", "/markets"), t("Energy Markets", marketTab("Energy")),
    t("Startups", "/startup-success"), t("Corporate", marketTab("Corporate")),
    t("Investment"), t("M&A", "/mergers-acquisitions"),
    t("International", "/international-news"),
  ] },
  { title: "Technology", links: [
    t("Tech News", "/technology"), t("AI & Cloud", marketTab("AI and Cloud Infrastructure")),
    t("IT"), t("Cybersecurity", "/cybersecurity"), t("Software"),
    t("Innovation", "/innovation"), t("Science"),
  ] },
  { title: "Industry", links: [
    t("Manufacturing", "/manufacturing"), t("Healthcare", "/healthcare"), t("Automotive"),
    t("Energy", "/energy"), t("Infrastructure"), t("Supply Chain", "/supply-chain"),
    t("Smart Cities", "/smart-cities"), t("Retail", "/consumer-retail"), t("More Industries"),
  ] },
  { title: "Leaders", links: [
    t("CEOs", "/ceospotlight"), t("Founders"), t("Interviews"), t("Women Leaders"),
    t("Young Achievers"), t("Profiles"), t("Governance", "/leadership-governance"),
  ] },
  { title: "Magazine", links: [
    t("Latest Issue", "/magazine#latest-issue"), t("Cover Stories", "/cover-stories"),
    t("Special Editions", "/magazine#all-editions"), t("Archive", "/magazine#all-editions"),
  ] },
  { title: "Lifestyle", links: [t("Health"), t("Travel"), t("Fashion"), t("Culture"), t("Entertainment"), t("Education")] },
  { title: "Books & Stories", links: [t("Books"), t("Authors"), t("Reviews"), t("Biographies"), t("Inspiring Stories")] },
  { title: "Opinion", links: [t("Editorial"), t("Expert Columns"), t("Analysis"), t("Research"), t("Case Studies")] },
  { title: "Media", links: [t("Videos"), t("Podcasts"), t("Events"), t("Awards")] },
  { title: "About", links: [t("About Us", "/about-us"), t("Editorial Policy"), t("Advertise", "/advertise"), t("Write for Us"), t("Contact")] },
];
export function MarketsTicker() {
  const [cards, setCards] = useState<TickerCard[]>([]);
  const [showSecurities, setShowSecurities] = useState(false);

  const menuRootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const isPausedRef = useRef(false);
  const pausedUntilRef = useRef(0);
  const rafRef = useRef<number | null>(null);

  // Fetch live market data.
  useEffect(() => {
    let isMounted = true;

    const loadData = async () => {
      try {
        const data = await getQuotes();

        if (!isMounted) return;

        const tickerData: TickerCard[] = [
          ...(data.usIndices ?? []).map((item: any) => ({
            symbol: item.name,
            value: item.value,
            change: parseChange(item.change),
          })),

          ...(data.stocks ?? []).map((item: any) => ({
            symbol: item.symbol ?? item.name,
            value: item.value,
            change: parseChange(item.change),
          })),

          ...(data.crypto ?? []).map((item: any) => ({
            symbol: item.name,
            value: item.value,
            change: parseChange(item.change),
          })),

          ...(data.commodities ?? []).map((item: any) => ({
            symbol: item.name,
            value: item.value,
            change: parseChange(item.change),
          })),

          ...(data.indianIndices ?? []).map((item: any) => ({
            symbol: item.name,
            value: item.value,
            change: parseChange(item.change),
          })),
        ].filter((item): item is TickerCard => item.change !== null);

        setCards(tickerData);
      } catch (error) {
        console.error("Failed to load market ticker data:", error);
      }
    };

    loadData();

    const interval = window.setInterval(loadData, 60000);

    return () => {
      isMounted = false;
      window.clearInterval(interval);
    };
  }, []);

  // Keep the mega-menu open until the reader closes it:
  // click outside, press Esc, pick a link, or click Menu again.
  useEffect(() => {
    if (!showSecurities) return;

    const onMouseDown = (event: MouseEvent) => {
      if (
        menuRootRef.current &&
        !menuRootRef.current.contains(event.target as Node)
      ) {
        setShowSecurities(false);
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setShowSecurities(false);
    };

    document.addEventListener("mousedown", onMouseDown);
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("mousedown", onMouseDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [showSecurities]);

  /* ---------- Ticker track helpers ----------
     offsetRef is the track's position in px (0 .. halfway).
     Only setTrackX writes the transform, so the auto-scroll loop
     and the arrow buttons never fight over it.                  */

  const setTrackX = (x: number) => {
    const el = trackRef.current;
    if (!el) return;
    el.style.transform = `translateX(${-x}px)`;
  };

  /* Pause auto-scroll for a fixed time (used after an arrow click). */
  const pauseFor = (ms: number) => {
    pausedUntilRef.current = Math.max(
      pausedUntilRef.current,
      performance.now() + ms
    );
  };

  /* One arrow click moves exactly one card (plus its gap). */
  const scrollByAmount = (direction: "left" | "right") => {
    const el = trackRef.current;
    if (!el) return;

    const halfway = el.scrollWidth / 2;
    if (halfway <= 0) return;

    const firstCard = el.children[0] as HTMLElement | undefined;
    const gap = 16; // matches gap-4 on the track
    const step = (firstCard?.offsetWidth ?? 180) + gap;

    pauseFor(4000);

    // Move to the next position without wrapping, so the slide is smooth.
    const target = offsetRef.current + (direction === "left" ? -step : step);

    el.style.transition = "transform 0.4s ease";
    setTrackX(target);
    offsetRef.current = target;

    // After the slide finishes, wrap back into [0, halfway) silently.
    window.setTimeout(() => {
      const track = trackRef.current;
      if (!track) return;

      let wrapped = offsetRef.current % halfway;
      if (wrapped < 0) wrapped += halfway;

      track.style.transition = "none";
      offsetRef.current = wrapped;
      setTrackX(wrapped);
    }, 420);
  };

  /* Continuous auto-scroll. Paused while hovered, touched,
     or within the window after an arrow click.               */
  useEffect(() => {
    if (cards.length === 0) return;

    const speed = 0.5;

    const step = (now: number) => {
      const el = trackRef.current;
      const paused =
        isPausedRef.current || now < pausedUntilRef.current;

      if (el && !paused) {
        const halfway = el.scrollWidth / 2;

        offsetRef.current += speed;

        if (halfway > 0 && offsetRef.current >= halfway) {
          offsetRef.current -= halfway;
        }

        setTrackX(offsetRef.current);
      }

      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);

    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [cards]);

  const pauseAutoScroll = () => {
    isPausedRef.current = true;
  };

  const resumeAutoScroll = () => {
    isPausedRef.current = false;
  };

  const closeMenu = () => {
    setShowSecurities(false);
  };

  return (
    <div ref={menuRootRef} className="pt-securities-bar w-full relative">
      <div className="pt-container flex items-stretch">
        {/* Menu trigger */}
        <div className="relative flex-shrink-0 flex items-center">
                    <button
            type="button"
            onClick={() => setShowSecurities((previous) => !previous)}
            aria-label="Top Securities menu"
            aria-expanded={showSecurities}
            style={{
              height: "44px",
              padding: "0 18px",
              backgroundColor: "#CC0000",
              border: "none",
              borderRadius: "8px",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "10px",
              color: "#ffffff",
              fontSize: "17px",
              fontWeight: 700,
              lineHeight: 1,
              fontFamily: "'DM Sans', Arial, Helvetica, sans-serif",
              cursor: "pointer",
              flexShrink: 0,
              boxSizing: "border-box",
            }}
          >
            <MenuIcon size={22} strokeWidth={2} />
            <span>Menu</span>
            <ChevronDown
              size={16}
              strokeWidth={2}
              style={{
                transform: showSecurities ? "rotate(180deg)" : "none",
                transition: "transform 0.15s ease",
              }}
            />
          </button>
        </div>

        {/* Continuously auto-scrolling market cards */}
        <div
          className="relative flex items-center flex-1 min-w-0 pl-3 gap-2"
          onMouseEnter={pauseAutoScroll}
          onMouseLeave={resumeAutoScroll}
        >
          <button
            type="button"
            className="pt-securities-scroll-arrow hidden sm:flex items-center justify-center"
            onClick={() => {
              pauseAutoScroll();
              scrollByAmount("left");
            }}
            aria-label="Scroll left"
          >
            <ChevronLeft size={16} />
          </button>

          <div
            className="overflow-hidden py-2 flex-1"
            onTouchStart={pauseAutoScroll}
            onTouchEnd={resumeAutoScroll}
          >
            <div
              ref={trackRef}
              className="flex items-center gap-4 w-max will-change-transform"
            >
              {[...cards, ...cards].map((card, i) => (
                <div
                  key={`${card.symbol}-${i}`}
                  className="pt-market-card flex items-center gap-2 flex-shrink-0"
                >
                  <span className="text-xs text-gray-400 font-medium truncate">
                    {card.symbol}
                  </span>

                  <span className="text-sm font-semibold">
                    {card.value}
                  </span>

                  <span
                    className={`flex items-center gap-0.5 text-xs font-medium ${
                      card.change >= 0
                        ? "pt-market-card-positive"
                        : "pt-market-card-negative"
                    }`}
                  >
                    {card.change >= 0 ? (
                      <TrendingUp size={11} />
                    ) : (
                      <TrendingDown size={11} />
                    )}

                    {card.change >= 0 ? "+" : ""}
                    {card.change}%
                  </span>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            className="pt-securities-scroll-arrow hidden sm:flex items-center justify-center"
            onClick={() => {
              pauseAutoScroll();
              scrollByAmount("right");
            }}
            aria-label="Scroll right"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      {/* Mega menu */}
      {showSecurities && (
        <div
          role="navigation"
          aria-label="Site menu"
          className="absolute inset-x-0 top-full z-50 max-h-[82vh] overflow-y-auto overscroll-contain border-t-2 border-b-2 border-[#ED1C24] bg-black pb-6 text-white shadow-2xl"
        >
          <div className="pt-container">
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/15 bg-black py-3 lg:hidden">
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-white">
                Sections &amp; Markets
              </span>
              <button
                type="button"
                onClick={closeMenu}
                className="rounded border border-white/25 px-2.5 py-1 text-[11px] font-semibold text-gray-200 hover:border-white hover:text-white"
              >
                Close &times;
              </button>
            </div>
            <div className="grid grid-cols-1 gap-x-6 gap-y-6 py-5 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-8 sm:py-8 lg:grid-cols-6">
              {/* Link columns */}

              {megaMenuColumns.map((column) => (
                <div key={column.title} className="min-w-0">
                  <h4 className="border-b border-white/15 pb-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#ED1C24]">
                    {column.title}
                  </h4>

                  <ul className="mt-4 space-y-2.5">
                    {column.links.map((link) => (
                      <li key={link.label}>
                        <Link
                          to={link.path}
                          onClick={closeMenu}
                          className="text-[13px] font-medium text-gray-300 underline-offset-4 transition-colors hover:text-white hover:underline"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

              {/* Featured story (first Markets story from your data) */}

              {marketArticles[0] && (
                <div className="col-span-full min-w-0 border-t border-white/15 pt-4">
                  <h4 className="border-b border-white/15 pb-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#ED1C24]">
                    Featured
                  </h4>

                  <Link
                    to={`/article/${marketArticles[0].id}`}
                    onClick={closeMenu}
                    className="group mt-4 block"
                  >
                    <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-gray-400">
                      {marketArticles[0].category}
                    </span>

                    <span className="mt-1.5 block font-serif text-[17px] font-bold leading-[1.25] text-white group-hover:underline">
                      {marketArticles[0].title}
                    </span>

                    <span className="mt-2 line-clamp-3 block text-[12px] leading-[1.5] text-gray-400">
                      {marketArticles[0].dek}
                    </span>

                    <span className="mt-3 inline-block border-b border-white/50 pb-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
                      Read the post →
                    </span>
                  </Link>
                </div>
              )}
            </div>

            {/* Utility row */}

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/15 py-4">
              <Link
                to="/signup"
                onClick={closeMenu}
                className="text-[12px] font-semibold text-white underline-offset-4 hover:underline"
              >
                Sign Up
              </Link>

              <Link
                to="/magazine"
                onClick={closeMenu}
                className="text-[12px] text-gray-400 underline-offset-4 hover:text-white hover:underline"
              >
                Digital Edition
              </Link>

              <Link
                to="/Privacy"
                onClick={closeMenu}
                className="text-[12px] text-gray-400 underline-offset-4 hover:text-white hover:underline"
              >
                Privacy Policy
              </Link>

              <Link
                to="/terms"
                onClick={closeMenu}
                className="text-[12px] text-gray-400 underline-offset-4 hover:text-white hover:underline"
              >
                Terms of Use
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* =========================================================
   MARKETS PAGE
   Data source: Global Corporate News Digest (Oct 2026)
   — "Market Snapshot" + "1 Markets and Finance" section only.
========================================================= */

type MarketTab =
  | "Overview"
  | "Regional Snapshot"
  | "Market Themes"
  | "Market Stories";

const tabs: MarketTab[] = [
  "Overview",
  "Regional Snapshot",
  "Market Themes",
  "Market Stories",
];

/* ---------- Market Snapshot (Illustrative) ---------- */

interface RegionRow {
  region: string;
  dealValue: number;
  earningsGrowth: number;
  hiringOutlook: "Mixed" | "Stable";
}

const regionalSnapshot: RegionRow[] = [
  {
    region: "North America",
    dealValue: 21.4,
    earningsGrowth: 10.3,
    hiringOutlook: "Mixed",
  },
  {
    region: "Europe",
    dealValue: 48.5,
    earningsGrowth: 13.8,
    hiringOutlook: "Mixed",
  },
  {
    region: "Asia-Pacific",
    dealValue: 4.4,
    earningsGrowth: 3.6,
    hiringOutlook: "Stable",
  },
  {
    region: "Latin America",
    dealValue: 38.5,
    earningsGrowth: 17.7,
    hiringOutlook: "Mixed",
  },
  {
    region: "Middle East and Africa",
    dealValue: 15.7,
    earningsGrowth: 7.8,
    hiringOutlook: "Stable",
  },
];

/* ---------- Markets & Finance — Section at a glance ---------- */

interface ThemeRow {
  theme: string;
  momentum: string;
  outlook: "Neutral" | "Positive";
}

const marketThemes: ThemeRow[] = [
  {
    theme: "Capital markets",
    momentum: "Building",
    outlook: "Neutral",
  },
  {
    theme: "Credit conditions",
    momentum: "Moderate",
    outlook: "Neutral",
  },
  {
    theme: "Treasury yields",
    momentum: "Uneven",
    outlook: "Neutral",
  },
  {
    theme: "Equity valuations",
    momentum: "Moderate",
    outlook: "Positive",
  },
];

const maxDealValue = Math.max(
  ...regionalSnapshot.map((region) => region.dealValue)
);

export function MarketsPage() {
  // Active tab is synchronized with the URL query parameter.
  const [searchParams, setSearchParams] = useSearchParams();

  const tabParam = searchParams.get("tab") as MarketTab | null;

  const activeTab: MarketTab =
    tabParam && tabs.includes(tabParam) ? tabParam : "Overview";

  const selectTab = (tab: MarketTab) =>
    setSearchParams(tab === "Overview" ? {} : { tab });

  const hiringBadge: Record<RegionRow["hiringOutlook"], string> = {
    Mixed: "bg-amber-50 text-amber-700",
    Stable: "bg-emerald-50 text-emerald-700",
  };

  const outlookBadge: Record<ThemeRow["outlook"], string> = {
    Neutral: "bg-gray-100 text-gray-600",
    Positive: "bg-emerald-50 text-emerald-700",
  };

  const showSnapshot =
    activeTab === "Overview" || activeTab === "Regional Snapshot";

  const showThemes =
    activeTab === "Overview" || activeTab === "Market Themes";

  const showStories =
    activeTab === "Overview" || activeTab === "Market Stories";

  return (
    <main className="min-h-screen bg-white text-[#17140F]">
      <div className="pt-container">
        {/* Red editorial rule */}
        <div className="border-t-[3px] border-[#d71920] pt-4 sm:pt-5" />

        {/* Page heading */}
        <header className="pb-5">
          <h1 className="font-serif text-[30px] font-bold leading-tight sm:text-[36px]">
            Markets Dashboard
          </h1>

          <p className="mt-1 text-[13px] text-[#777]">
            Capital flows, earnings, rate expectations and the deals that moved global markets.
          </p>
        </header>

        {/* Tabs */}
        <nav
          aria-label="Markets sections"
          className="border-b border-[#dedede]"
        >
          <div className="flex min-w-0 gap-7 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => selectTab(tab)}
                className={`relative whitespace-nowrap pb-3 pt-1 text-[12px] font-semibold transition ${
                  activeTab === tab
                    ? "text-[#d71920]"
                    : "text-[#666] hover:text-black"
                }`}
              >
                {tab}

                {activeTab === tab && (
                  <span className="absolute inset-x-0 bottom-[-1px] h-[2px] bg-[#d71920]" />
                )}
              </button>
            ))}
          </div>
        </nav>

        {/* Dashboard content */}
        <div className="pb-16 pt-5 sm:pt-6">
          {/* Regional Snapshot */}
          {showSnapshot && (
            <section aria-labelledby="regional-snapshot-heading">
              <h2
                id="regional-snapshot-heading"
                className="font-serif text-[18px] font-bold"
              >
                Market Snapshot
              </h2>

              <p className="mb-4 mt-1 text-[11px] text-[#777]">
                Illustrative regional indicators.
              </p>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[620px] border-collapse text-left">
                  <thead>
                    <tr className="border-b border-black">
                      <th className="py-2 pr-4 text-[10px] font-bold uppercase">
                        Region
                      </th>
                      <th className="py-2 pr-4 text-[10px] font-bold uppercase">
                        Deal Value (US$ bn)
                      </th>
                      <th className="py-2 pr-4 text-[10px] font-bold uppercase">
                        Earnings Growth
                      </th>
                      <th className="py-2 text-[10px] font-bold uppercase">
                        Hiring Outlook
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {regionalSnapshot.map((row) => (
                      <tr
                        key={row.region}
                        className="border-b border-[#ececec] last:border-b-0"
                      >
                        <td className="py-2.5 pr-4 text-[11px] font-semibold">
                          {row.region}
                        </td>

                        <td className="py-2.5 pr-4 text-[11px]">
                          <div className="flex items-center gap-3">
                            <span className="w-10 font-mono font-bold text-[#555]">
                              {row.dealValue.toFixed(1)}
                            </span>

                            <span className="h-1.5 w-28 overflow-hidden rounded-full bg-[#f0f0f0]">
                              <span
                                className="block h-full rounded-full bg-[#d71920]"
                                style={{
                                  width: `${(row.dealValue / maxDealValue) * 100}%`,
                                }}
                              />
                            </span>
                          </div>
                        </td>

                        <td className="py-2.5 pr-4 text-[11px] font-semibold text-emerald-600">
                          ▲ {row.earningsGrowth.toFixed(1)}%
                        </td>

                        <td className="py-2.5 text-[11px]">
                          <span
                            className={`inline-flex rounded-[3px] px-2 py-0.5 text-[10px] font-bold ${hiringBadge[row.hiringOutlook]}`}
                          >
                            {row.hiringOutlook}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* Market Themes */}
          {showThemes && (
            <section
              aria-labelledby="market-themes-heading"
              className={showSnapshot ? "mt-7 sm:mt-8" : ""}
            >
              <h2
                id="market-themes-heading"
                className="font-serif text-[18px] font-bold"
              >
                Markets &amp; Finance: Section at a Glance
              </h2>

              <p className="mb-4 mt-1 text-[11px] text-[#777]">
                Capital flows, earnings, rate expectations and the deals that moved global markets.
              </p>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[520px] border-collapse text-left">
                  <thead>
                    <tr className="border-b border-black">
                      <th className="py-2 pr-4 text-[10px] font-bold uppercase">
                        Theme
                      </th>
                      <th className="py-2 pr-4 text-[10px] font-bold uppercase">
                        Momentum
                      </th>
                      <th className="py-2 text-[10px] font-bold uppercase">
                        Outlook
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {marketThemes.map((row) => (
                      <tr
                        key={row.theme}
                        className="border-b border-[#ececec] last:border-b-0"
                      >
                        <td className="py-2.5 pr-4 text-[11px] font-semibold">
                          {row.theme}
                        </td>

                        <td className="py-2.5 pr-4 text-[11px] text-[#555]">
                          {row.momentum}
                        </td>

                        <td className="py-2.5 text-[11px]">
                          <span
                            className={`inline-flex rounded-[3px] px-2 py-0.5 text-[10px] font-bold ${outlookBadge[row.outlook]}`}
                          >
                            {row.outlook}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* Market Stories */}
          {showStories && (
            <section
              aria-labelledby="market-stories-heading"
              className={
                showSnapshot || showThemes ? "mt-7 sm:mt-8" : ""
              }
            >
              <h2
                id="market-stories-heading"
                className="mb-4 font-serif text-[18px] font-bold"
              >
                Markets &amp; Finance Stories
              </h2>

              <div className="grid gap-4 md:grid-cols-2">
                {marketArticles.map((story) => (
                  <Link
                    key={story.id}
                    to={`/article/${story.id}`}
                    className="group flex flex-col rounded-[7px] border border-[#dedede] bg-white p-4 transition-[border-color,box-shadow] duration-200 hover:border-[#d71920]/40 hover:shadow-md"
                  >
                    <div className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#d71920]">
                      {story.category}
                    </div>

                    <h3 className="mt-2 font-serif text-[16px] font-bold leading-snug transition-colors duration-200 group-hover:text-[#d71920]">
                      {story.title}
                    </h3>

                    <p className="mt-2 line-clamp-3 text-[12px] leading-relaxed text-[#555]">
                      {story.dek}
                    </p>

                    <p className="mt-2 text-[10px] text-[#999]">
                      By {story.author} &nbsp;·&nbsp; {story.readTime}
                    </p>

                    <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 border-t border-[#ececec] pt-3 text-[11px]">
                      {story.keyFacts.map((fact) => (
                        <Fragment key={fact.label}>
                          <dt className="text-[10px] font-bold uppercase text-[#999]">
                            {fact.label}
                          </dt>

                          <dd
                            className={
                              fact.label === "Est. Value"
                                ? "font-mono font-bold"
                                : fact.label === "Company"
                                  ? "font-semibold"
                                  : ""
                            }
                          >
                            {fact.value}
                          </dd>
                        </Fragment>
                      ))}
                    </dl>

                    <span className="mt-4 inline-flex items-center gap-1 text-[11px] font-semibold text-[#d71920]">
                      Read the post

                      <span
                        aria-hidden="true"
                        className="transition-transform duration-200 group-hover:translate-x-0.5"
                      >
                        →
                      </span>
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}

          <p className="mt-6 text-[10px] text-[#999]">
            Illustrative data for display purposes only.
          </p>
        </div>
      </div>
    </main>
  );
}
export function TopicPage() {
  const { name } = useParams();
  return (
    <main className="pt-container min-h-[50vh] py-8">
      <h1 className="border-t-[3px] border-[#d71920] pt-4 font-serif text-[32px] font-bold">{name}</h1>
      <p className="mt-2 text-sm text-gray-500">Stories coming soon.</p>
    </main>
  );
}