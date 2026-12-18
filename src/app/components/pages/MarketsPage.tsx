import { useEffect, useMemo, useState, type ReactNode } from "react";
import { Link, useNavigate } from "react-router";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  Globe,
  TrendingDown,
  TrendingUp,
  Zap,
} from "lucide-react";
import { NewsletterCTA } from "../NewsletterCTA";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { getQuotes } from "../../../services/marketApi";
import { PrideTimesAd } from "../AdSenseSlots";
import {
  octEditionArticles,
  octEditionGlance,
  octEditionMeta,
  octEditionArticlePath,
  type OctEditionArticle,
} from "../../data/octEditionData";

/* Builds /markets?tab=<Tab> links. */
const marketTabPath = (tab: string) => `/markets?tab=${encodeURIComponent(tab)}`;

const MARKET_INDUSTRIES = [
  "Global Economy and Finance",
  "Energy",
  "AI and Cloud Infrastructure",
  "Corporate",
];

const marketStories: OctEditionArticle[] = octEditionArticles.filter(
  (article) => MARKET_INDUSTRIES.includes(article.industry)
);

/* Headline figures that relate to markets. */
const marketGlance = octEditionGlance.filter((item) =>
  /growth|inflation|oil|hyperscaler|nvidia/i.test(item.indicator)
);

const industryNames = Array.from(
  new Set(marketStories.map((article) => article.industry))
);
const latestNewsTabs = ["All", ...industryNames];

const PAGE_SIZE = 6;

const pickStory = (index: number): OctEditionArticle =>
  marketStories[index % marketStories.length];

type MarketItem = {
  symbol: string;
  value: string | number;
  change: string;
  up: boolean;
};

const QUICK_LINKS = [
  { label: "Business News", to: "/business-news" },
  { label: "Technology", to: "/technology" },
  { label: "Energy", to: "/energy" },
  { label: "Healthcare", to: "/healthcare" },
  { label: "International Business", to: "/international-news" },
  { label: "Magazine", to: "/magazine" },
];

/* =========================================================
   HOMEPAGE-STYLE UI BUILDING BLOCKS
========================================================= */

function SectionHeading({
  children,
  action,
  to,
}: {
  children: ReactNode;
  action?: string;
  to?: string;
}) {
  return (
    <div className="flex items-baseline justify-between border-t-2 border-[#c9000b] pt-2">
      <h2 className="font-serif text-[1.45rem] leading-[1.08] font-bold tracking-[-.02em] text-[#101522]">
        {children}
      </h2>
      {action && to && (
        <Link
          to={to}
          className="flex shrink-0 items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-[#b9000a] hover:underline"
        >
          {action}
          <ArrowRight size={13} />
        </Link>
      )}
    </div>
  );
}

function ChangeChip({ change, up }: { change: string; up: boolean }) {
  return (
    <span
      className={`flex items-center gap-1 text-[11px] font-semibold tabular-nums ${
        up ? "text-emerald-400" : "text-red-400"
      }`}
    >
      {up ? (
        <TrendingUp size={11} strokeWidth={2.25} />
      ) : (
        <TrendingDown size={11} strokeWidth={2.25} />
      )}
      {change}
    </span>
  );
}

function MarketStoryGrid({ stories }: { stories: OctEditionArticle[] }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {stories.map((story) => (
        <article key={story.id}>
          <Link
            to={octEditionArticlePath(story)}
            className="group flex h-full flex-col overflow-hidden rounded-lg border border-[#e2dfe4] bg-white shadow-sm"
          >
            <div className="overflow-hidden bg-gray-100">
              <ImageWithFallback
                src={story.image}
                alt={story.title}
                className="aspect-[1.9] w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-1 flex-col p-4">
              <p className="text-xs font-bold uppercase tracking-wide text-[#b9000a]">
                {story.industry} · {story.location}
              </p>
              <h3 className="mt-1 font-serif text-lg sm:text-xl font-bold leading-snug text-[#101522] group-hover:underline line-clamp-2">
                {story.title}
              </h3>
              <p className="mt-2 text-sm text-[#3d4353] line-clamp-2">
                {story.lede}
              </p>
              <p className="mt-auto pt-3 flex items-center gap-2 text-xs sm:text-sm text-[#3d4353]">
                <Clock size={14} />
                <span>{story.publishedAt}</span>
                <span aria-hidden="true">·</span>
                <span>{story.readTime}</span>
              </p>
            </div>
          </Link>
        </article>
      ))}
    </div>
  );
}

/* =========================================================
   MARKETS PAGE
========================================================= */

export function MarketsPage() {
  const navigate = useNavigate();
  const [slide, setSlide] = useState(0);
  const [activeMarketTab, setActiveMarketTab] =
    useState<"Indices" | "Crypto">("Indices");
  const [activeNewsTab, setActiveNewsTab] = useState("All");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const [marketSnapshotData, setMarketSnapshotData] = useState<
    Record<string, MarketItem[]>
  >({
    Indices: [],
    Crypto: [],
  });

  /* ---------- LIVE MARKET QUOTES ---------- */
  useEffect(() => {
    const loadMarketData = async () => {
      try {
        const data = await getQuotes();

        setMarketSnapshotData({
          Indices: data.indices.map((item: any) => ({
            symbol: item.name,
            value: item.value,
            change: item.change,
            up: item.up,
          })),
          Crypto: data.crypto.map((item: any) => ({
            symbol: item.name,
            value: item.value,
            change: item.change,
            up: item.up,
          })),
        });
      } catch (error) {
        console.error("Market API Error:", error);
      }
    };

    loadMarketData();
    const interval = setInterval(loadMarketData, 60000);
    return () => clearInterval(interval);
  }, []);

  /* ---------- LATEST NEWS FILTERING ---------- */
  const filteredStories = useMemo(
    () =>
      activeNewsTab === "All"
        ? marketStories
        : marketStories.filter((article) => article.industry === activeNewsTab),
    [activeNewsTab]
  );

  const latestStories = filteredStories.slice(0, visibleCount);
  const hasMore = visibleCount < filteredStories.length;

  const selectTab = (tab: string) => {
    setActiveNewsTab(tab);
    setVisibleCount(PAGE_SIZE);
  };

  /* ---------- EMPTY STATE ---------- */
  if (marketStories.length === 0) {
    return (
      <div className="min-h-screen bg-[#faf9f9] text-[#101522]">
        <div className="mx-auto w-full max-w-[1720px] px-4 py-16 sm:px-6 xl:px-8">
          <h1 className="font-serif text-3xl font-bold text-[#101522]">
            Markets
          </h1>
          <p className="mt-3 text-sm text-[#3d4353]">
            No markets stories are available yet.
          </p>
        </div>
      </div>
    );
  }

  /* ---------- DERIVED STORY SLOTS ---------- */
  const slides = [pickStory(0), pickStory(1), pickStory(2), pickStory(3)];
  const lead = slides[slide];
  const featuredStrip = [
    pickStory(4),
    pickStory(5),
    pickStory(6),
    pickStory(7),
    pickStory(8),
  ];
  const topMarketStories = [pickStory(1), pickStory(2), pickStory(3)];
  const interviewStory = pickStory(6);
  const interviewRelated = pickStory(7);
  const editorsPick = pickStory(8);
  const quotes = marketSnapshotData[activeMarketTab] || [];

  const changeSlide = (delta: number) =>
    setSlide((previous) => (previous + delta + slides.length) % slides.length);

  return (
    <div className="min-h-screen bg-[#faf9f9] text-[#101522]">
      <main className="mx-auto w-full max-w-[1720px] px-4 sm:px-6 xl:px-8 pt-3 pb-8">
        {/* 1. HERO CAROUSEL + FEATURED STRIP + LIVE MARKETS ASIDE */}
        <div className="mt-2 grid items-start gap-5 lg:grid-cols-[minmax(0,2.68fr)_minmax(300px,1fr)] xl:gap-6">
          <div className="min-w-0">
            <section
              aria-label="Lead market stories"
              className="relative isolate flex min-h-[405px] flex-col justify-between overflow-hidden rounded-lg bg-[#101f30] px-5 py-5 text-white sm:min-h-[371px] sm:px-7 sm:py-6 xl:min-h-[377px]"
            >
              <ImageWithFallback
                key={lead.id}
                src={lead.image}
                alt={lead.title}
                className="absolute inset-0 -z-20 h-full w-full object-cover object-[62%_center]"
              />
              <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(5,12,23,.88),rgba(5,12,23,.65)_50%,rgba(5,12,23,.12)_100%),linear-gradient(0deg,rgba(5,12,23,.78),transparent_35%)]" />
              <div aria-live="polite">
                <span className="inline-flex rounded bg-[#a5181b] px-2.5 py-1 text-xs sm:text-sm font-bold uppercase leading-tight text-white">
                  {lead.industry}
                </span>
                <h1 className="mt-2.5 max-w-[85%] font-serif text-[clamp(1.75rem,3.3vw,3.1rem)] leading-[1.06] font-bold tracking-[-.03em] text-white">
                  {lead.title}
                </h1>
                <p className="mt-3 max-w-[560px] text-sm sm:text-lg leading-snug font-medium text-gray-100 line-clamp-2">
                  {lead.lede}
                </p>
                <button
                  type="button"
                  onClick={() => navigate(octEditionArticlePath(lead))}
                  className="mt-4 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#c9000b] px-5 text-sm font-bold text-white hover:bg-[#a80008] transition cursor-pointer"
                >
                  Read Full Story
                  <ArrowRight size={17} />
                </button>
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium text-gray-100">
                  <span className="flex items-center gap-1.5">
                    <Clock size={15} />
                    {lead.readTime}
                  </span>
                  <span className="hidden items-center gap-1.5 border-l border-white/60 pl-3 sm:flex">
                    <Globe size={15} />
                    {lead.location}
                  </span>
                  <span className="flex items-center gap-1.5 border-l border-white/60 pl-3">
                    {lead.publishedAt}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="mr-1 flex items-center">
                    {slides.map((article, index) => (
                      <button
                        key={article.id}
                        type="button"
                        aria-label={`Show market story ${index + 1}: ${article.title}`}
                        aria-pressed={index === slide}
                        onClick={() => setSlide(index)}
                        className="grid size-11 place-items-center min-[1280px]:w-8 cursor-pointer"
                      >
                        <span
                          className={`size-2.5 rounded-full ${
                            index === slide ? "bg-[#ff2835]" : "bg-white"
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    aria-label="Previous market story"
                    onClick={() => changeSlide(-1)}
                    className="grid size-11 place-items-center rounded-full border border-white/80 bg-black/20 hover:bg-white/20 cursor-pointer"
                  >
                    <ChevronLeft size={19} />
                  </button>
                  <button
                    type="button"
                    aria-label="Next market story"
                    onClick={() => changeSlide(1)}
                    className="grid size-11 place-items-center rounded-full border border-white/80 bg-black/20 hover:bg-white/20 cursor-pointer"
                  >
                    <ChevronRight size={19} />
                  </button>
                </div>
              </div>
            </section>

            {/* 5-Card Featured Market Headlines Strip */}
            <section className="mt-3" aria-label="Featured market headlines">
              <SectionHeading action="All Business News" to="/business-news">
                Market Movers
              </SectionHeading>
              <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-5">
                {featuredStrip.map((article) => (
                  <Link
                    key={article.id}
                    to={octEditionArticlePath(article)}
                    className="group relative isolate flex min-h-[181px] flex-col justify-end overflow-hidden rounded-lg bg-[#16191d] px-3 py-2.5 text-left text-white"
                  >
                    <ImageWithFallback
                      src={article.image}
                      alt={article.title}
                      className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <span className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/70 via-40% to-transparent to-85%" />
                    <span className="self-start rounded-sm bg-[#b9000a] px-1.5 py-0.5 text-[10px] font-bold uppercase text-white">
                      {article.industry}
                    </span>
                    <span className="mt-1.5 block text-sm leading-snug font-bold text-white group-hover:underline line-clamp-3">
                      {article.title}
                    </span>
                    <span className="mt-1.5 flex items-center gap-1.5 text-xs text-gray-200">
                      <Clock size={13} />
                      {article.readTime}
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          </div>

          {/* Right Aside: Live Markets Panel + Top Market Stories */}
          <aside className="grid min-w-0 gap-3 sm:grid-cols-2 lg:grid-cols-1">
            <section
              className="rounded-lg bg-[#101522] p-4 text-white shadow-[0_2px_5px_#17152215]"
              aria-label="Live market quotes"
            >
              <div className="flex items-center justify-between border-b border-white/15 pb-2.5">
                <h2 className="font-serif text-lg font-bold tracking-tight text-white">
                  Live Markets
                </h2>

                <div className="flex gap-1.5">
                  {(["Indices", "Crypto"] as const).map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setActiveMarketTab(tab)}
                      className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wide transition cursor-pointer ${
                        activeMarketTab === tab
                          ? "bg-[#c9000b] text-white"
                          : "bg-white/10 text-gray-300 hover:bg-white/20"
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>

              {quotes.length === 0 && (
                <p className="py-4 text-xs text-gray-400">
                  Loading live quotes…
                </p>
              )}

              <div className="divide-y divide-white/10">
                {quotes.slice(0, 5).map((market) => (
                  <div
                    key={market.symbol}
                    className="flex items-center justify-between py-2.5"
                  >
                    <span className="text-xs font-semibold text-gray-100">
                      {market.symbol}
                    </span>

                    <div className="flex items-center gap-3">
                      <span className="text-xs tabular-nums text-gray-300">
                        {market.value}
                      </span>
                      <ChangeChip change={market.change} up={market.up} />
                    </div>
                  </div>
                ))}
              </div>

              <Link
                to={marketTabPath("Overview")}
                className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-gray-200 hover:text-white hover:underline"
              >
                View all markets
                <ArrowRight size={12} />
              </Link>
            </section>

            <section
              className="rounded-lg border border-[#dedde2] bg-white px-3.5 pt-1.5 pb-1 shadow-[0_2px_5px_#17152215]"
              aria-label="Top market stories"
            >
              <SectionHeading action="See All" to="/business-news">
                Top Market Stories
              </SectionHeading>
              <div className="divide-y divide-[#e7e5ea]">
                {topMarketStories.map((article) => (
                  <Link
                    key={article.id}
                    to={octEditionArticlePath(article)}
                    className="group grid min-h-[100px] w-full grid-cols-[34%_1fr] items-center gap-3 py-2 text-left"
                  >
                    <ImageWithFallback
                      src={article.image}
                      alt={article.title}
                      className="aspect-[1.52] w-full rounded-md object-cover"
                    />
                    <span className="min-w-0">
                      <span className="block text-[11px] leading-tight font-bold text-[#b9000a] uppercase truncate">
                        {article.industry}
                      </span>
                      <span className="mt-1 block font-serif text-[0.98rem] leading-[1.15] font-bold tracking-[-.015em] text-[#101522] group-hover:underline line-clamp-2">
                        {article.title}
                      </span>
                      <span className="mt-1.5 block text-xs leading-tight text-[#3d4353]">
                        {article.publishedAt} <span aria-hidden="true">·</span>{" "}
                        {article.readTime}
                      </span>
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          </aside>
        </div>

        {/* 2. FEATURED ANALYSIS ROW */}
        <section className="mt-8 border-t border-[#efb9bd] pt-3">
          <SectionHeading action="Explore Analysis" to="/business-news">
            Market Analysis &amp; Strategy
          </SectionHeading>
          <div className="mt-4 grid overflow-hidden rounded-lg border border-[#e2dfe4] bg-white shadow-sm lg:grid-cols-12">
            <Link
              to={octEditionArticlePath(interviewStory)}
              className="group block overflow-hidden bg-gray-100 lg:col-span-6"
            >
              <ImageWithFallback
                src={interviewStory.image}
                alt={interviewStory.title}
                className="aspect-[16/10] h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </Link>

            <div className="flex flex-col justify-center p-5 lg:col-span-6 lg:p-8">
              <span className="text-xs font-bold uppercase tracking-wide text-[#b9000a]">
                {interviewStory.industry} · {interviewStory.location}
              </span>

              <Link
                to={octEditionArticlePath(interviewStory)}
                className="group block"
              >
                <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-bold leading-tight text-[#101522] group-hover:underline line-clamp-3">
                  {interviewStory.title}
                </h2>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#3d4353] line-clamp-3">
                  {interviewStory.lede}
                </p>
              </Link>

              {interviewStory.highlights && interviewStory.highlights.length > 0 && (
                <ul className="mt-4 space-y-1.5 border-t border-[#e7e5ea] pt-3 text-sm text-[#3d4353]">
                  {interviewStory.highlights.slice(0, 3).map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="mt-0.5 font-bold text-[#c9000b]">•</span>
                      <span className="line-clamp-2">{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-4 border-t border-[#e7e5ea] pt-3">
                <Link
                  to={octEditionArticlePath(interviewRelated)}
                  className="group inline-flex items-center gap-2 text-sm font-bold text-[#101522] hover:text-[#b9000a] hover:underline"
                >
                  <span className="line-clamp-1">{interviewRelated.title}</span>
                  <ArrowRight size={14} className="shrink-0 text-[#b9000a]" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 3. EDITOR'S PICK + NUMBERS AT A GLANCE */}
        <section className="mt-9 grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading action="Explore More" to={editorsPick.sectionPath}>
              Editor&apos;s Pick
            </SectionHeading>

            <Link
              to={octEditionArticlePath(editorsPick)}
              className="group mt-4 grid grid-cols-1 overflow-hidden rounded-lg border border-[#e2dfe4] bg-white shadow-sm sm:grid-cols-2"
            >
              <div className="overflow-hidden bg-gray-100">
                <ImageWithFallback
                  src={editorsPick.image}
                  alt={editorsPick.title}
                  className="aspect-[16/10] h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-5">
                <span className="text-xs font-bold uppercase tracking-wide text-[#b9000a]">
                  {editorsPick.industry}
                </span>

                <h3 className="mt-1.5 font-serif text-xl font-bold leading-snug text-[#101522] group-hover:underline line-clamp-3">
                  {editorsPick.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[#3d4353] line-clamp-3">
                  {editorsPick.lede}
                </p>

                {editorsPick.highlights && editorsPick.highlights.length > 0 && (
                  <ul className="mt-3 space-y-1 border-t border-[#e7e5ea] pt-2.5 text-xs text-[#3d4353]">
                    {editorsPick.highlights.slice(0, 2).map((item, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <span className="mt-0.5 font-bold text-[#c9000b]">•</span>
                        <span className="line-clamp-2">{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </Link>
          </div>

          {marketGlance.length > 0 && (
            <div className="lg:col-span-5">
              <SectionHeading>Numbers at a Glance</SectionHeading>

              <div className="mt-4 overflow-hidden rounded-lg border border-[#e2dfe4] bg-white px-4 shadow-sm">
                <ul className="divide-y divide-[#e7e5ea]">
                  {marketGlance.map((item) => (
                    <li
                      key={item.indicator}
                      className="flex items-center justify-between gap-4 py-3"
                    >
                      <div className="min-w-0 pr-2">
                        <p className="text-sm font-bold leading-snug text-[#101522]">
                          {item.indicator}
                        </p>
                        <p className="mt-0.5 text-xs text-[#3d4353]">
                          {item.source}
                        </p>
                      </div>

                      <div className="shrink-0 text-right">
                        <span className="inline-block rounded-full border border-[#efb9bd] bg-[#fff5f5] px-3 py-1 text-xs font-extrabold tabular-nums text-[#b9000a] whitespace-nowrap">
                          {item.figure}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </section>

        {/* ADVERTISEMENT */}
        <PrideTimesAd variant="first" className="my-8" />

        {/* 4. LATEST MARKETS NEWS — filterable card grid */}
        <section className="mt-8 border-t border-[#efb9bd] pt-3">
          <SectionHeading>
            Latest Markets News · {octEditionMeta.edition} · {octEditionMeta.date}
          </SectionHeading>
          <p className="mb-4 mt-1 text-[#3d4353]">
            Markets coverage: the global economy and inflation, energy and oil
            prices, AI spending and funding, and corporate deals.
          </p>

          <div
            className="mb-5 flex flex-wrap gap-2"
            aria-label="Market desk filters"
          >
            {latestNewsTabs.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => selectTab(tab)}
                className={`inline-flex min-h-10 items-center rounded-full border px-4 text-sm font-bold transition cursor-pointer ${
                  activeNewsTab === tab
                    ? "border-[#c9000b] bg-[#c9000b] text-white"
                    : "border-[#d9d5dc] bg-white text-[#101522] hover:border-[#b9000a]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {latestStories.length === 0 ? (
            <p className="py-6 text-sm text-[#3d4353]">
              No stories in this category yet.
            </p>
          ) : (
            <MarketStoryGrid stories={latestStories} />
          )}

          {hasMore && (
            <div className="mt-7 flex flex-col items-center gap-2 border-t border-[#e7e5ea] pt-5">
              <button
                type="button"
                onClick={() =>
                  setVisibleCount((count) =>
                    Math.min(count + PAGE_SIZE, filteredStories.length)
                  )
                }
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#c9000b] px-6 text-sm font-bold text-white transition hover:bg-[#a80008] cursor-pointer"
              >
                Show more stories
              </button>
              <span className="text-xs text-[#3d4353]">
                Showing {latestStories.length} of {filteredStories.length}
              </span>
            </div>
          )}

          <p className="mt-5 border-t border-[#e7e5ea] pt-3 text-xs leading-relaxed text-[#3d4353]">
            {lead.editorNote}
          </p>
        </section>

        {/* SECOND ADVERTISEMENT */}
        <PrideTimesAd variant="second" className="my-6" />

        {/* NEWSLETTER CTA */}
        <NewsletterCTA
          title="Stay Ahead with The Pride Times"
          description="Daily briefings on Markets delivered to your inbox."
          newsletterKey="markets-morning"
        />

        {/* QUICK LINKS STRIP */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-x-6 border-t border-[#efb9bd] pt-2 text-sm">
          <div className="flex flex-wrap items-center gap-x-4">
            <span className="flex min-h-11 items-center gap-2 font-bold text-[#b9000a]">
              <Zap size={16} />
              Quick Links:
            </span>
            {QUICK_LINKS.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                className="relative min-h-11 inline-flex items-center pl-3 before:absolute before:top-[15px] before:left-0 before:h-3.5 before:border-l before:border-[#dbd8df] hover:underline"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <Link
            to="/magazine"
            className="inline-flex min-h-11 items-center gap-2 font-semibold hover:underline"
          >
            Explore Digital Edition <ArrowRight size={15} />
          </Link>
        </div>
      </main>
    </div>
  );
}

export default MarketsPage;
