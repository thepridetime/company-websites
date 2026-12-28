import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import {
  ArrowRight,
  Clock,
  Cpu,
  Layers,
  MapPin,
  TrendingDown,
  TrendingUp,
} from "lucide-react";

import { getQuotes } from "../../../services/marketApi";
import { PrideTimesAd } from "../AdSenseSlots";
import {
  defaultFeaturedInnovation,
  defaultTopInnovationStories,
  defaultLatestInnovationNews,
  defaultMarketSnapshot,
  defaultInnovationMetrics,
  type InnovationStory,
} from "../../data/innovationData";
import { innovationExtraStories } from "../../data/innovationArticleData";

type MarketItem = {
  symbol: string;
  value: string | number;
  change: string;
  up: boolean;
};

type MarketTab = "Indices" | "Crypto";

const storyHref = (story: { id: string; url?: string }) =>
  story.url || `/article/${story.id}`;

const PAGE_SIZE = 8;

const allStories: InnovationStory[] = Array.from(
  new Map(
    [
      ...defaultLatestInnovationNews,
      ...defaultTopInnovationStories,
      ...innovationExtraStories,
    ].map((story) => [story.id, story] as const)
  ).values()
);

const leadStory = defaultFeaturedInnovation;
const majorStories = defaultTopInnovationStories.slice(0, 2);
const editorsPick = defaultTopInnovationStories[2] ?? defaultTopInnovationStories[0];
const sideHeadlines = defaultLatestInnovationNews.slice(0, 4);

const categoryNames = Array.from(new Set(allStories.map((s) => s.category)));
const newsTabs = ["All", ...categoryNames];

const categoryGroups = categoryNames.map((name) => ({
  name,
  stories: allStories.filter((s) => s.category === name),
}));

const READINESS_STAGES: Record<string, { stage: string; pct: number; catalyst: string }> = {
  "AI HARDWARE": {
    stage: "Commercial Scale",
    pct: 88,
    catalyst: "Photonics interconnects & liquid cooling tackle hyperscale thermal limits.",
  },
  ROBOTICS: {
    stage: "Commercial Rollout",
    pct: 76,
    catalyst: "Warehouse & factory fleets move from pilots to multi-site logistics networks.",
  },
  "SMART MANUFACTURING": {
    stage: "Commercial Rollout",
    pct: 80,
    catalyst: "Digital twins and AI vision systems run continuous daily plant operations.",
  },
  "SPACE TECH": {
    stage: "Global Scale",
    pct: 90,
    catalyst: "Reusable launch vehicles & LEO constellations expand remote broadband.",
  },
  "QUANTUM COMPUTING": {
    stage: "Lab → Pilot",
    pct: 48,
    catalyst: "1,000-qubit milestones shift focus toward fault-tolerant error correction.",
  },
  "ENERGY TECH": {
    stage: "Commercial Rollout",
    pct: 72,
    catalyst: "LFP holds 85–90% utility BESS share while sodium-ion targets extreme cold climates.",
  },
  BIOTECH: {
    stage: "Clinical Translation",
    pct: 64,
    catalyst: "CRISPR base/prime editing & AI-designed biologics enter Phase 3 human trials.",
  },
};

const deepDiveStory =
  allStories.find((s) => s.id === "innovation-edge-ai-npu-silicon") ??
  allStories[0];

function ChangeChip({ change, up }: { change: string; up: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-1 text-[11px] font-semibold tabular-nums ${
        up ? "text-emerald-600" : "text-red-600"
      }`}
    >
      {up ? <TrendingUp size={11} strokeWidth={2.25} /> : <TrendingDown size={11} strokeWidth={2.25} />}
      {change}
    </span>
  );
}

export function InnovationPage() {
  const [activeMarketTab, setActiveMarketTab] = useState<MarketTab>("Indices");
  const [liveMarket, setLiveMarket] = useState<Record<MarketTab, MarketItem[]> | null>(null);

  const [activeNewsTab, setActiveNewsTab] = useState("All");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const newsListRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const loadMarketData = async () => {
      try {
        const data = await getQuotes();
        setLiveMarket({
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
  }, []);

  const liveRows = liveMarket?.[activeMarketTab] ?? [];
  const marketRows: MarketItem[] =
    liveRows.length > 0
      ? liveRows
      : defaultMarketSnapshot[activeMarketTab].map((item) => ({
          symbol: item.symbol,
          value: item.value,
          change: item.change,
          up: item.up,
        }));

  const filteredStories = useMemo(
    () =>
      activeNewsTab === "All"
        ? allStories
        : allStories.filter((story) => story.category === activeNewsTab),
    [activeNewsTab]
  );

  const latestStories =
    activeNewsTab === "All"
      ? filteredStories.slice(0, visibleCount)
      : filteredStories;

  const hasMore =
    activeNewsTab === "All" && visibleCount < filteredStories.length;

  const selectTab = (tab: string) => {
    setActiveNewsTab(tab);
    setVisibleCount(PAGE_SIZE);
  };

  const openCategoryFeed = (name: string) => {
    selectTab(name);
    window.requestAnimationFrame(() => {
      newsListRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  };

  return (
    <div className="min-h-screen bg-white text-[#101522] antialiased">
      <div className="mx-auto w-full max-w-[1640px] px-4 sm:px-6 lg:px-10">
        <main className="pb-16 pt-6 md:pt-8">
          {/* =================================================
              MASTHEAD & DESK NAVIGATION
          ================================================= */}
          <header className="mb-8 border-b border-gray-200 pb-5">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <div className="mb-1.5 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#ED1C24]">
                  <Cpu size={13} />
                  <span>Frontier Desk</span>
                </div>
                <h1
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  className="text-3xl font-bold tracking-tight text-[#101522] sm:text-4xl lg:text-[42px]"
                >
                  Innovation &amp; Frontier Tech
                </h1>
                <p className="mt-1.5 max-w-2xl text-sm text-gray-600">
                  Coverage of AI hardware, industrial robotics, quantum milestones, and next-generation manufacturing.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {categoryNames.slice(0, 4).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => openCategoryFeed(cat)}
                    className="border border-gray-200 bg-[#FAF9F7] px-3 py-1.5 text-xs font-semibold text-[#101522] transition-colors hover:border-[#101522] hover:bg-[#101522] hover:text-white"
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </header>

          {/* =================================================
              1. ASYMMETRIC LEAD FEATURE + BREAKTHROUGH WATCH
          ================================================= */}
          <section className="mb-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
            {/* Lead Feature (7 cols) */}
            <div className="lg:col-span-7">
              <Link
                to={storyHref(leadStory)}
                className="group relative flex h-full min-h-[380px] flex-col justify-end overflow-hidden bg-[#101522] sm:min-h-[460px]"
              >
                <ImageWithFallback
                  src={leadStory.image}
                  alt={leadStory.title}
                  priority
                  className="absolute inset-0 h-full w-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0D14] via-[#0A0D14]/65 to-transparent" />

                <div className="relative z-10 p-6 sm:p-8">
                  <span className="inline-block bg-[#ED1C24] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white">
                    {leadStory.category}
                  </span>

                  <h2
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                    className="mt-3 text-2xl font-bold leading-[1.15] text-white group-hover:underline sm:text-3xl lg:text-[34px]"
                  >
                    {leadStory.title}
                  </h2>

                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-gray-200 sm:text-[15px]">
                    {leadStory.summary}
                  </p>

                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-white">
                    Read Full Analysis
                    <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </div>

            {/* Breakthrough Watch + Editor's Pick (5 cols) */}
            <div className="flex flex-col justify-between gap-5 lg:col-span-5">
              <div className="space-y-5">
                {majorStories.map((story) => (
                  <Link
                    key={story.id}
                    to={storyHref(story)}
                    className="group grid grid-cols-1 gap-4 border border-gray-200 bg-[#FAF9F7] p-4 transition-colors hover:border-[#101522] sm:grid-cols-[160px_1fr]"
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden bg-gray-200 sm:aspect-auto sm:h-full">
                      <ImageWithFallback
                        src={story.image}
                        alt={story.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>

                    <div className="flex flex-col justify-between">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#ED1C24]">
                          {story.category}
                        </span>
                        <h3
                          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                          className="mt-1 text-lg font-bold leading-snug text-[#101522] group-hover:underline"
                        >
                          {story.title}
                        </h3>
                        {story.summary && (
                          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-gray-600">
                            {story.summary}
                          </p>
                        )}
                      </div>

                      <div className="mt-2.5 flex items-center gap-1.5 text-[11px] text-gray-500">
                        <Clock size={11} />
                        <span>{story.publishedAt}</span>
                        <span>·</span>
                        <span>{story.readTime}</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>

              {/* Editor's Pick Strip */}
              {editorsPick && (
                <Link
                  to={storyHref(editorsPick)}
                  className="group flex items-center justify-between gap-4 border-l-4 border-[#ED1C24] bg-[#101522] p-4 text-white transition-colors hover:bg-[#192033]"
                >
                  <div className="min-w-0">
                    <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#ED1C24]">
                      Editor&apos;s Pick · {editorsPick.category}
                    </span>
                    <h4 className="mt-1 line-clamp-2 font-serif text-base font-bold leading-snug text-white group-hover:underline">
                      {editorsPick.title}
                    </h4>
                  </div>
                  <ArrowRight
                    size={18}
                    className="shrink-0 text-gray-300 transition-transform group-hover:translate-x-1 group-hover:text-white"
                  />
                </Link>
              )}
            </div>
          </section>

          {/* =================================================
              2. GLOBAL INNOVATION METRICS BAND
          ================================================= */}
          <section
            aria-label="Innovation Metrics"
            className="mb-12 border-t-2 border-[#ED1C24] bg-[#101522] px-6 py-6 text-white sm:px-8"
          >
            <div className="mb-5 flex items-center justify-between border-b border-white/15 pb-2.5">
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-gray-200">
                Global Innovation Indicators
              </span>
              <span className="text-[11px] text-gray-400">Verified Sector Benchmarks</span>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {defaultInnovationMetrics.map((metric) => {
                const isNeg = metric.change.trim().startsWith("-");
                const tagLabel =
                  metric.iconType === "capex"
                    ? "AI Capex"
                    : metric.iconType === "revenue"
                      ? "Cloud Revenue"
                      : metric.iconType === "exports"
                        ? "Chip Exports"
                        : "Deep-Tech VC";
                return (
                  <div
                    key={metric.id}
                    className="border-l border-white/15 pl-4 first:border-l-0 first:pl-0"
                  >
                    <span className="mb-1 block text-[10px] font-bold uppercase tracking-[0.14em] text-[#ED1C24]">
                      {tagLabel}
                    </span>
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-serif text-2xl font-bold tabular-nums text-white sm:text-[28px]">
                        {metric.value}
                      </span>
                      <span
                        className={`text-xs font-bold tabular-nums ${
                          isNeg ? "text-red-400" : "text-emerald-400"
                        }`}
                      >
                        {metric.change}
                      </span>
                    </div>
                    <p className="mt-1 text-xs font-medium text-gray-300">
                      {metric.label}
                    </p>
                    <p className="mt-0.5 text-[10px] uppercase tracking-wider text-gray-500">
                      {metric.changePeriod}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* =================================================
              3. FRONTIER READINESS RADAR (TOP SECTION #3)
          ================================================= */}
          <section aria-label="Frontier Technology Readiness" className="mb-12">
            <div className="mb-5 flex flex-col justify-between gap-2 border-b border-gray-200 pb-3 sm:flex-row sm:items-end">
              <div>
                <div className="mb-1 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#ED1C24]">
                  <Layers size={12} />
                  <span>Adoption Tracker</span>
                </div>
                <h2
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  className="text-2xl font-bold text-[#101522]"
                >
                  Frontier Readiness Radar
                </h2>
              </div>
              <span className="text-xs text-gray-500">
                Commercial maturity across {categoryGroups.length} tracked sectors
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {categoryGroups.slice(0, 6).map((group) => {
                const meta = READINESS_STAGES[group.name.toUpperCase()] ?? {
                  stage: "Active Deployment",
                  pct: 68,
                  catalyst: group.stories[0]?.summary ?? "Emerging enterprise adoption across global markets.",
                };
                const anchorStory = group.stories[0];
                return (
                  <div
                    key={group.name}
                    className="flex flex-col justify-between border border-gray-200 bg-[#FAF9F7] p-5 transition-colors hover:border-[#101522]"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#101522]">
                          {group.name}
                        </span>
                        <span className="bg-white px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#ED1C24] border border-gray-200">
                          {meta.stage}
                        </span>
                      </div>

                      {/* Readiness Progress Track */}
                      <div className="mt-3 h-1.5 w-full bg-gray-200">
                        <div
                          className="h-full bg-[#101522]"
                          style={{ width: `${meta.pct}%` }}
                        />
                      </div>

                      <p className="mt-3 text-xs leading-relaxed text-gray-600">
                        {meta.catalyst}
                      </p>
                    </div>

                    {anchorStory && (
                      <Link
                        to={storyHref(anchorStory)}
                        className="mt-4 inline-flex items-center justify-between gap-2 border-t border-gray-200 pt-3 text-xs font-bold text-[#101522] hover:text-[#ED1C24]"
                      >
                        <span className="line-clamp-1">{anchorStory.title}</span>
                        <ArrowRight size={13} className="shrink-0" />
                      </Link>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* =================================================
              4. FILTERABLE INNOVATION FEED + LIVE MARKETS RAIL
          ================================================= */}
          <section ref={newsListRef} className="mb-14 scroll-mt-20">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              {/* Left 8 Cols: Interactive Feed */}
              <div className="lg:col-span-8">
                <div className="mb-5 flex flex-col justify-between gap-3 border-b border-gray-200 pb-3 sm:flex-row sm:items-end">
                  <h2
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                    className="text-2xl font-bold text-[#101522]"
                  >
                    Latest Dispatches
                  </h2>

                  <div className="flex flex-wrap gap-4">
                    {newsTabs.map((tab) => {
                      const active = activeNewsTab === tab;
                      return (
                        <button
                          key={tab}
                          type="button"
                          onClick={() => selectTab(tab)}
                          className={`border-b-2 pb-1.5 text-xs font-bold tracking-wide transition-colors ${
                            active
                              ? "border-[#ED1C24] text-[#101522]"
                              : "border-transparent text-gray-500 hover:text-[#101522]"
                          }`}
                        >
                          {tab}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="divide-y divide-gray-200">
                  {latestStories.map((story) => (
                    <Link
                      key={story.id}
                      to={storyHref(story)}
                      className="group grid grid-cols-[110px_1fr] items-start gap-4 py-5 sm:grid-cols-[210px_1fr] sm:gap-6"
                    >
                      <div className="aspect-[16/10] w-full overflow-hidden bg-gray-100">
                        <ImageWithFallback
                          src={story.image}
                          alt={story.title}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-x-2 text-[10px] font-bold uppercase tracking-[0.12em]">
                          <span className="text-[#ED1C24]">{story.category}</span>
                          {story.location && (
                            <>
                              <span className="text-gray-300">•</span>
                              <span className="inline-flex items-center gap-1 text-gray-500">
                                <MapPin size={10} />
                                {story.location}
                              </span>
                            </>
                          )}
                        </div>

                        <h3
                          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                          className="mt-1.5 text-lg font-bold leading-snug text-[#101522] group-hover:underline sm:text-xl"
                        >
                          {story.title}
                        </h3>

                        {story.summary && (
                          <p className="mt-1.5 line-clamp-2 hidden text-sm leading-relaxed text-gray-600 sm:block">
                            {story.summary}
                          </p>
                        )}

                        <div className="mt-2 flex items-center gap-1.5 text-[11px] text-gray-500">
                          <Clock size={11} />
                          <span>
                            {story.publishedAt} · {story.readTime}
                          </span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>

                {hasMore && (
                  <div className="mt-6 flex flex-col items-center gap-2 border-t border-gray-200 pt-6">
                    <button
                      type="button"
                      onClick={() =>
                        setVisibleCount((count) =>
                          Math.min(count + PAGE_SIZE, filteredStories.length)
                        )
                      }
                      className="border border-[#101522] px-7 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-[#101522] transition-colors hover:bg-[#101522] hover:text-white"
                    >
                      Load More Stories
                    </button>
                    <span className="text-xs text-gray-500">
                      Showing {latestStories.length} of {filteredStories.length}
                    </span>
                  </div>
                )}
              </div>

              {/* Right 4 Cols: Live Markets + Top Headlines + Ad */}
              <aside className="space-y-8 lg:col-span-4">
                {/* Live Markets Snapshot */}
                <div className="border border-gray-200 bg-[#FAF9F7] p-5">
                  <div className="mb-4 flex items-center justify-between border-b border-gray-200 pb-3">
                    <h3 className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#101522]">
                      Live Tech Markets
                    </h3>
                    <div className="flex gap-1">
                      {(["Indices", "Crypto"] as MarketTab[]).map((tab) => (
                        <button
                          key={tab}
                          type="button"
                          onClick={() => setActiveMarketTab(tab)}
                          className={`px-2.5 py-1 text-[11px] font-bold transition-colors ${
                            activeMarketTab === tab
                              ? "bg-[#101522] text-white"
                              : "bg-white text-gray-600 hover:text-[#101522]"
                          }`}
                        >
                          {tab}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="divide-y divide-gray-200">
                    {marketRows.slice(0, 6).map((row) => (
                      <div
                        key={row.symbol}
                        className="flex items-center justify-between py-2.5 first:pt-0 last:pb-0"
                      >
                        <span className="text-xs font-bold text-[#101522]">
                          {row.symbol}
                        </span>
                        <div className="flex items-center gap-3">
                          <span className="text-xs font-semibold tabular-nums text-gray-700">
                            {row.value}
                          </span>
                          <ChangeChip change={row.change} up={row.up} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quick-Scan Headlines */}
                <div className="border-t-2 border-[#101522] pt-4">
                  <h3 className="mb-3 text-xs font-extrabold uppercase tracking-[0.14em] text-[#101522]">
                    Briefing Wire
                  </h3>
                  <ul className="divide-y divide-gray-200">
                    {sideHeadlines.map((story) => (
                      <li key={story.id}>
                        <Link
                          to={storyHref(story)}
                          className="group block py-3"
                        >
                          <span className="text-[10px] font-bold uppercase tracking-wider text-[#ED1C24]">
                            {story.category}
                          </span>
                          <h4 className="mt-1 font-serif text-[15px] font-bold leading-snug text-[#101522] group-hover:underline">
                            {story.title}
                          </h4>
                          <span className="mt-1 block text-[11px] text-gray-500">
                            {story.publishedAt}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:sticky lg:top-20">
                  <PrideTimesAd />
                </div>
              </aside>
            </div>
          </section>

          {/* =================================================
              5. DEEP DIVE SPOTLIGHT + SECTOR BRIEFINGS
          ================================================= */}
          <section className="border-t-2 border-[#101522] pt-8">
            {deepDiveStory && (
              <Link
                to={storyHref(deepDiveStory)}
                className="group mb-10 grid grid-cols-1 overflow-hidden border border-gray-200 bg-[#FAF9F7] transition-colors hover:border-[#101522] lg:grid-cols-12"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-gray-200 lg:col-span-5 lg:aspect-auto">
                  <ImageWithFallback
                    src={deepDiveStory.image}
                    alt={deepDiveStory.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-7">
                  <span className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#ED1C24]">
                    Deep Dive · {deepDiveStory.category}
                  </span>
                  <h2
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                    className="mt-2 text-2xl font-bold leading-snug text-[#101522] group-hover:underline sm:text-[28px]"
                  >
                    {deepDiveStory.title}
                  </h2>
                  {deepDiveStory.summary && (
                    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-gray-600">
                      {deepDiveStory.summary}
                    </p>
                  )}
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#101522] group-hover:text-[#ED1C24]">
                    Read Deep Dive
                    <ArrowRight size={13} />
                  </span>
                </div>
              </Link>
            )}

            <div className="mb-6 flex items-baseline justify-between">
              <h2
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                className="text-2xl font-bold text-[#101522]"
              >
                Explore by Sector
              </h2>
              <Link
                to="/technology"
                className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#ED1C24] hover:underline"
              >
                Technology Desk
                <ArrowRight size={12} />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
              {categoryGroups.slice(0, 6).map((group) => (
                <div
                  key={group.name}
                  className="flex flex-col justify-between border-t-2 border-[#101522] pt-3"
                >
                  <div>
                    <div className="mb-3 flex items-center justify-between border-b border-gray-200 pb-2">
                      <span className="text-xs font-extrabold uppercase tracking-[0.12em] text-[#101522]">
                        {group.name}
                      </span>
                      <span className="text-[11px] font-medium text-gray-500">
                        {group.stories.length} {group.stories.length === 1 ? "story" : "stories"}
                      </span>
                    </div>

                    <ul className="divide-y divide-gray-100">
                      {group.stories.slice(0, 2).map((s) => (
                        <li key={s.id} className="py-2 first:pt-0 last:pb-0">
                          <Link
                            to={storyHref(s)}
                            className="group block font-serif text-[15px] font-bold leading-snug text-[#101522] hover:underline"
                          >
                            {s.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => openCategoryFeed(group.name)}
                    className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#ED1C24] hover:underline"
                  >
                    Filter {group.name}
                    <ArrowRight size={12} />
                  </button>
                </div>
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

export default InnovationPage;
