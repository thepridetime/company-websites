import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { NumbersAtAGlance } from "./NumbersAtAGlance";

import MagazineImg from "../../../imports/pt30image.png";
import businessNyseTrading from "../../../imports/business-nyse-trading.jpg";
import businessStockDrop from "../../../imports/business-stock-drop.png";
import businessAviationJet from "../../../imports/business-aviation-jet.png";
import businessJioDigital from "../../../imports/business-jio-digital.png";
import businessGoldmanNyse from "../../../imports/business-goldman-nyse.png";
import energyTanks from "../../../imports/energy-tanks.png";
import warehouseRobotics from "../../../imports/warehouse-robotics.png";
import dataCentre from "../../../imports/data-centre.png";
import supplyChainMap from "../../../imports/supply-chain-map.png";
import img_FIN4 from "../../../imports/FIN4.png";
import microsoftDatacenterAi from "../../../imports/microsoft-datacenter-ai.jpg";
import hsbcBankBuilding from "../../../imports/hsbc-bank-building.jpg";

import {
  hero,
  headlineNews,
  corporateNews,
  startupNews,
  maDeals,
  earningsNews,
  type BusinessArticle,
} from "../../data/businessNewsData";
import {
  octEditionArticles,
  octEditionMeta,
  octEditionGlance,
  octEditionArticlePath,
} from "../../data/octEditionData";
import {
  maEdition1Articles,
  maEdition1Meta,
  maEdition1DealTable,
  maEdition1Sources,
  maEdition1ArticlePath,
  maEdition1IndustryOrder,
} from "../../data/maEdition1Data";
import {
  digestArticles,
  digestArticlePath,
  digestSections,
} from "../../data/digestArticleData";
import { MarketSnapshot } from "../market/MarketSnapshot";

/* =========================================================
   AD SLOTS
   Four ads per page: below the top band, after Trending Now,
   after the M&A digest, and at the bottom.
========================================================= */

const AD_SLOTS = {
  topBand: "5373718974",
  inArticle: "8042854193",
  digest: "5608262547",
  bottom: "6810700989",
} as const;

/* =========================================================
   TYPES
========================================================= */

/* One card shape for every business story, whichever data file it
   comes from, so the whole page can use the same layout. */
interface NewsCard {
  id: string;
  title: string;
  lede: string;
  image: string;
  /* Red kicker above the headline (industry or category). */
  label: string;
  /* Filter tab the story belongs to. */
  tab: string;
  location?: string;
  when: string;
  readTime?: string;
  path: string;
}

/* =========================================================
   GOOGLE ADSENSE
========================================================= */

import { PrideTimesAd as SharedPrideTimesAd } from "../AdSenseSlots";

function PrideTimesAd(_props: {
  slot?: string;
  format?: "auto" | "fluid";
  layout?: string;
  layoutKey?: string;
}) {
  return <SharedPrideTimesAd variant="first" className="my-8" />;
}

/* =========================================================
   STORY LIST
   Every business story on the site, newest edition first.
   Nothing is removed; duplicates by id are dropped.
========================================================= */

const categoryImages: Record<string, string> = {
  TELECOM: businessJioDigital,
  BANKING: businessGoldmanNyse,
  AEROSPACE: businessAviationJet,
  ENERGY: energyTanks,
  RETAIL: warehouseRobotics,
  LUXURY: businessStockDrop,
};

const fallbackPool = [
  dataCentre,
  supplyChainMap,
  businessStockDrop,
  warehouseRobotics,
];

function legacyImage(story: BusinessArticle, index: number): string {
  return (
    story.image ??
    categoryImages[story.category.toUpperCase()] ??
    fallbackPool[index % fallbackPool.length]
  );
}

/* Only business desks are shown here. */
const BUSINESS_SECTIONS = new Set([
  "Markets and Finance",
  "Mergers and Acquisitions",
  "Consumer and Retail",
  "Industry and Supply Chain",
  "Leadership and Governance",
]);

const octCards: NewsCard[] = octEditionArticles
  .filter((a) => BUSINESS_SECTIONS.has(a.section))
  .map((a) => ({
    id: a.id,
    title: a.title,
    lede: a.lede,
    image: a.image,
    label: a.industry,
    tab: a.section,
    location: a.location,
    when: a.publishedAt,
    readTime: a.readTime,
    path: octEditionArticlePath(a),
  }));

/* Business and economy figures only. */
const businessGlance = octEditionGlance.filter(
  (item) => !/obesity/i.test(item.indicator)
);

const maCards: NewsCard[] = maEdition1Articles.map((a) => ({
  id: a.id,
  title: a.title,
  lede: a.lede,
  image: a.image,
  label: a.industry,
  tab: a.section,
  location: a.location,
  when: a.publishedAt,
  readTime: a.readTime,
  path: maEdition1ArticlePath(a),
}));

const digestCards: NewsCard[] = digestArticles
  .filter((a) => BUSINESS_SECTIONS.has(a.section))
  .map((a) => ({
    id: a.id,
    title: a.title,
    lede: a.lede,
    image: a.image,
    label: a.section,
    tab: a.section,
    location: a.location,
    when: a.publishedAt,
    readTime: a.readTime,
    path: digestArticlePath(a),
  }));

const LEGACY_TAB = "Corporate & Startups";

const legacyCards: NewsCard[] = [
  hero,
  ...headlineNews,
  ...corporateNews,
  ...startupNews,
].map((a, index) => ({
  id: a.id,
  title: a.title,
  lede: a.excerpt ?? a.dek,
  image: legacyImage(a, index),
  label: a.category,
  tab: LEGACY_TAB,
  when: a.time,
  readTime: a.readTime,
  path: `/article/${a.id}`,
}));

const allCards: NewsCard[] = Array.from(
  new Map(
    [...octCards, ...maCards, ...digestCards, ...legacyCards]
      .filter((card) => card.id)
      .map((card) => [card.id, card] as const)
  ).values()
);

/* =========================================================
   FRONT-PAGE PICKS (same structure as the homepage)
========================================================= */

const leadStory = octCards[0] ?? allCards[0];
const featureStory = octCards[1] ?? allCards[1];

const editorsPick: NewsCard = {
  id: "deals-and-moves-roundup",
  title: "Deals and Moves Roundup",
  lede: "Transactions and partnerships reported in the past few weeks, mostly via Semiconductor Engineering's 2 October review.",
  image: img_FIN4,
  label: "CORPORATE",
  tab: "Corporate & Startups",
  when: "7 October 2026",
  readTime: "1 min read",
  path: "/article/deals-and-moves-roundup",
};

const latestNewsStories: NewsCard[] = maCards.slice(0, 5).map((card) => {
  if (card.id === "global-ma-record-pace-2026") {
    return {
      ...card,
      title: "Global M&A hits a record pace in 2026 as dealmaking tops $2.8 trillion",
      readTime: "3 min read",
    };
  }
  return {
    ...card,
    readTime: "3 min read",
  };
});

/* Hard-coded corporate moves (unchanged content). */

const corporateMoves = [
  {
    id: "microsoft-ai-datacenter",
    href: "/article/paramount-skydance-and-warner-bros-discovery-a-110-billion-deal-stuck-in-court",
    image: microsoftDatacenterAi,
    alt: "Microsoft Expands AI Infrastructure with New Data Center Investment",
    label: "MERGERS & ACQUISITIONS",
    region: "GLOBAL",
    title: "Microsoft Expands AI Infrastructure with New Data Center Investment",
    lede: "The company will invest $10 billion in new AI-ready data centers across the US and Europe.",
    when: "7 October 2026",
    readTime: "2 min read",
  },
  {
    id: "hsbc-restructuring",
    href: "/article/deals-and-moves-roundup",
    image: hsbcBankBuilding,
    alt: "HSBC to Restructure Operations Amid Cost-Cutting Drive",
    label: "BANKING",
    region: "EUROPE",
    title: "HSBC to Restructure Operations Amid Cost-Cutting Drive",
    lede: "HSBC announced a new restructuring plan to simplify its global operations and reduce costs.",
    when: "7 October 2026",
    readTime: "2 min read",
  },
];

/* Hard-coded earnings and market figures (unchanged content). */

const earningsWatch = [
  {
    id: "apple",
    name: "Apple (AAPL)",
    price: "$189.32",
    change: "+2.14%",
    up: true,
    note: "Q3 revenue beats estimates",
  },
  {
    id: "microsoft",
    name: "Microsoft (MSFT)",
    price: "$410.12",
    change: "+1.62%",
    up: true,
    note: "Cloud growth remains strong",
  },
  {
    id: "nvidia",
    name: "Nvidia (NVDA)",
    price: "$1,246.90",
    change: "-0.84%",
    up: false,
    note: "Mixed outlook after earnings",
  },
];

/* Newsletter strip: business stories, three shown at a time. */
const PROMO_VISIBLE = 3;
const promoStories = allCards.slice(0, 6);

/* Trending Now: eight shown by default, the rest on "View all".
   Starts with the original picks (octCards.slice(3)), then adds more
   business stories from the digest and M&A editions. Stories already used
   in the top band are skipped, and no story or image repeats. */
const TRENDING_DEFAULT = 8;
const TRENDING_MAX = 16;

const trendingTopBandIds = new Set(
  [octCards[0], octCards[1]].filter(Boolean).map((card) => card.id)
);

const trendingAll: NewsCard[] = (() => {
  const seenIds = new Set<string>(trendingTopBandIds);
  const seenImages = new Set<string>();
  const out: NewsCard[] = [];

  for (const card of [...octCards.slice(3), ...digestCards, ...maCards]) {
    if (!card.id || seenIds.has(card.id)) continue;
    if (card.image && seenImages.has(card.image)) continue;
    seenIds.add(card.id);
    if (card.image) seenImages.add(card.image);
    out.push(card);
    if (out.length === TRENDING_MAX) break;
  }

  return out;
})();

/* Filter tabs: department order from the digest first, then any
   other tab that appears in the data. */
const tabOrder = [
  ...digestSections
    .map((section) => section.name)
    .filter((name) => BUSINESS_SECTIONS.has(name)),
  LEGACY_TAB,
];
const presentTabs = new Set(allCards.map((card) => card.tab));
const latestNewsTabs = [
  "All",
  ...tabOrder.filter((tab) => presentTabs.has(tab)),
  ...Array.from(presentTabs).filter((tab) => !tabOrder.includes(tab)),
];

const PAGE_SIZE = 8;

/* M&A edition grouped by industry, in digest order. */
const maIndustries = maEdition1IndustryOrder
  .map((name) => ({
    name,
    stories: maEdition1Articles.filter((a) => a.industry === name),
  }))
  .filter((group) => group.stories.length > 0);

const maLead = maEdition1Articles[0];

const maValueChip = (article: (typeof maEdition1Articles)[number]) =>
  article.keyFacts.find((fact) =>
    ["Enterprise value", "Combined enterprise value", "Value"].includes(
      fact.label
    )
  );

/* =========================================================
   MAGAZINE
========================================================= */

const magazinePreview = {
  title: "The 2026 Global Industry Outlook",
  subtitle:
    "Energy security, AI infrastructure, supply-chain resilience and the forces reshaping global business.",
  image: MagazineImg,
};

/* =========================================================
   BADGES
========================================================= */

const earningsBadge: Record<string, string> = {
  BEAT: "inline-block bg-emerald-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-emerald-700",
  MISS: "inline-block bg-red-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-red-700",
};

const dealBadge: Record<string, string> = {
  Closed: "inline-block bg-gray-900 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white",
  Announced: "inline-block bg-blue-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-blue-700",
  Pending: "inline-block bg-amber-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-amber-700",
};

/* =========================================================
   LOGOS (unchanged SVG content)
========================================================= */

function AppleLogo() {
  return (
    <svg className="h-3.5 w-3.5 shrink-0" viewBox="0 0 170 170" fill="currentColor">
      <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.75 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.35.13-9.16-1.9-14.42-6.08-3.7-3.04-7.69-7.79-11.97-14.24-6.3-9.52-11.19-20.4-14.67-32.64-3.48-12.24-5.22-23.77-5.22-34.59 0-14.97 3.8-27.42 11.41-37.35 7.6-9.93 17.06-15.01 28.38-15.24 4.58 0 9.8 1.25 15.66 3.76 5.86 2.5 9.77 3.8 11.73 3.91 1.74 0 5.8-1.36 12.18-4.07 6.38-2.71 11.75-3.96 16.11-3.76 12.06.63 21.72 5.09 28.98 13.38-10.45 6.32-15.56 15.23-15.34 26.74.22 9.02 3.65 16.63 10.29 22.83 6.64 6.2 14.59 9.68 23.85 10.44-2.28 6.84-4.89 13.59-7.83 20.25zM119.22 33.15c0-6.85 2.5-13.43 7.51-19.74 5.01-6.31 11.23-10.74 18.66-13.29.33 2.17.5 4.13.5 5.87 0 6.85-2.6 13.54-7.81 20.07-5.21 6.53-11.47 10.74-18.78 12.63-.08-1.85-.08-3.69-.08-5.54z" />
    </svg>
  );
}

function MicrosoftLogo() {
  return (
    <svg className="h-3.5 w-3.5 shrink-0" viewBox="0 0 24 24">
      <path fill="#F25022" d="M1 1h10v10H1z" />
      <path fill="#7FBA00" d="M13 1h10v10H13z" />
      <path fill="#00A4EF" d="M1 13h10v10H1z" />
      <path fill="#FFB900" d="M13 13h10v10H13z" />
    </svg>
  );
}

function NvidiaLogo() {
  return (
    <svg className="h-3.5 w-3.5 shrink-0" viewBox="0 0 24 24" fill="#76B900">
      <path d="M8.938 6.702c.484-.047.98-.07 1.488-.07 4.195 0 7.746 2.375 9.473 5.86-1.399 2.922-4.148 5.008-7.465 5.567v-2.02c2.258-.492 4.102-1.996 5.066-4.004-1.285-2.438-3.82-4.031-6.727-4.031-.383 0-.75.031-1.117.078l-.718-1.38zm-2.094 2.82c.477-.18.984-.32 1.516-.414l.734 1.406c-.344.07-.672.18-.984.32-.977.438-1.766 1.156-2.281 2.055.805 1.766 2.438 3.016 4.383 3.328v1.656c-2.906-.39-5.328-2.227-6.398-4.875.75-1.578 1.836-2.773 3.03-3.476zm-2.844-1.633C5.938 6.133 8.359 5.25 10.984 5.25c5.367 0 9.875 3.383 11.594 8.188-1.898 4.297-5.969 7.375-10.773 7.828v1.734c5.844-.484 10.742-4.32 12.984-9.688C22.75 7.109 17.383 3 10.984 3c-3.156 0-6.07.977-8.484 2.656l1.5 2.235z" />
    </svg>
  );
}

function logoFor(id: string) {
  if (id === "apple") return <AppleLogo />;
  if (id === "microsoft") return <MicrosoftLogo />;
  return <NvidiaLogo />;
}

/* =========================================================
   SMALL UI PIECES (same as homepage)
========================================================= */

function ChangeChip({ change, up }: { change: string; up: boolean }) {
  return (
    <span
      className={`flex items-center gap-1 text-[11px] font-semibold tabular-nums ${up ? "text-emerald-500" : "text-red-500"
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

function SectionHeader({
  title,
  link,
  linkText = "View All",
  onClick,
}: {
  title: string;
  link?: string;
  linkText?: string;
  onClick?: () => void;
}) {
  const linkClass =
    "flex items-center gap-1 text-[10px] font-bold uppercase tracking-wide text-red-600 hover:underline";

  return (
    <div className="mb-4 flex items-baseline justify-between border-t-[3px] border-black pt-2">
      <h2 className="text-[13px] font-extrabold uppercase tracking-[0.04em] text-gray-950">
        {title}
      </h2>

      {onClick ? (
        <button type="button" onClick={onClick} className={linkClass}>
          {linkText}
          <ArrowRight size={10} />
        </button>
      ) : (
        link && (
          <Link to={link} className={linkClass}>
            {linkText}
            <ArrowRight size={10} />
          </Link>
        )
      )}
    </div>
  );
}

function Kicker({ children }: { children: React.ReactNode }) {
  return (
    <span className="block text-[11px] font-bold uppercase tracking-[0.08em] text-red-600">
      {children}
    </span>
  );
}

function TimeStamp({ children }: { children: React.ReactNode }) {
  return (
    <span className="flex items-center gap-1 text-[11px] text-gray-400">
      <Clock size={9} />
      {children}
    </span>
  );
}

/* Related box used under feature stories (same as homepage). */

function RelatedBox({
  items,
}: {
  items: { id: string; title: string; href: string; kicker?: string; when?: string }[];
}) {
  return (
    <div className="border border-gray-200 bg-gray-50/50 rounded-sm">
      <div className="flex items-center justify-between border-b border-gray-200 px-3 py-1.5 bg-gray-100/60 text-[10px] font-bold uppercase tracking-wider text-gray-600">
        <span>Related Coverage</span>
        <span className="text-[9px] font-semibold text-red-600">{items.length} Stories</span>
      </div>

      <ul className="divide-y divide-gray-200/80">
        {items.map((item) => (
          <li key={item.id}>
            <Link
              to={item.href}
              className="block px-3 py-2.5 transition-colors hover:bg-white"
            >
              {item.kicker && (
                <div className="text-[10px] font-bold uppercase tracking-wide text-red-600">
                  {item.kicker}
                </div>
              )}
              <h4 className="mt-0.5 line-clamp-2 text-[13px] font-bold leading-[1.3] text-gray-950 hover:underline">
                {item.title}
              </h4>
              {item.when && (
                <div className="mt-1 text-[10px] text-gray-400">
                  {item.when}
                </div>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* =========================================================
   BUSINESS NEWS PAGE
========================================================= */

export function BusinessNewsPage() {
  const [activeNewsTab, setActiveNewsTab] = useState("All");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [promoStart, setPromoStart] = useState(0);
  const [showAllTrending, setShowAllTrending] = useState(false);
  const [activeMarketTab, setActiveMarketTab] = useState<"Indices" | "Crypto">(
    "Indices"
  );

  const newsListRef = useRef<HTMLDivElement | null>(null);

  /* ---------- Newsletter strip ---------- */

  const visiblePromos = Array.from(
    { length: Math.min(PROMO_VISIBLE, promoStories.length) },
    (_, i) => promoStories[(promoStart + i) % promoStories.length]
  );

  const showPrevPromo = () =>
    setPromoStart(
      (s) => (s - 1 + promoStories.length) % promoStories.length
    );
  const showNextPromo = () =>
    setPromoStart((s) => (s + 1) % promoStories.length);

  /* ---------- Latest news filtering ---------- */

  const filteredStories = useMemo(
    () =>
      activeNewsTab === "All"
        ? allCards
        : allCards.filter((card) => card.tab === activeNewsTab),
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

  const scrollToLatestFeed = () => {
    newsListRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  /* ---------- Trending Now ---------- */

  const trendingStrip = showAllTrending
    ? trendingAll
    : trendingAll.slice(0, TRENDING_DEFAULT);

  const trendingHasMore = trendingAll.length > TRENDING_DEFAULT;

  /* ---------- Section picks ---------- */

  const relatedFeature = corporateMoves.map((m) => ({
    id: m.id,
    title: m.title,
    href: m.href,
  }));

  const relatedLead = latestNewsStories.slice(0, 3).map((s) => ({
    id: s.id,
    title: s.title,
    href: s.path,
    kicker: s.label,
    when: s.when,
  }));

  const todaysNews = latestNewsStories.slice(0, 3);
  const interviewStory = corporateMoves[0];
  const interviewRelated = corporateMoves[1];
  const industryLead = octCards[0];
  const existingIds = new Set(octCards.map((c) => c.id));
  const extraStories = [...latestNewsStories, ...corporateMoves].filter(
    (s) => !existingIds.has(s.id)
  );
  const industryRest = [...octCards.slice(1), ...extraStories].slice(0, 4);

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 antialiased">
      <div className="w-full px-4 md:px-6 xl:px-8">
        <main className="pb-16 pt-4 md:pt-6">
          {/* =================================================
              PAGE HEADING
          ================================================= */}

          <header className="mb-6 border-b border-gray-200 pb-4">
            <h1 className="text-[28px] font-extrabold tracking-tight text-gray-950 md:text-[36px]">
              Business News
            </h1>
          </header>

          {/* =================================================
              0. NEWSLETTER STRIP
          ================================================= */}

          <div className="mb-5 flex items-stretch gap-6 border-y border-gray-200 py-3">
            <div className="grid min-w-0 flex-1 grid-cols-1 gap-6 md:grid-cols-3">
              {visiblePromos.map((promo) => (
                <Link
                  key={promo.id}
                  to={promo.path}
                  className="group flex items-center gap-3"
                >
                  <div className="h-11 w-11 shrink-0 overflow-hidden rounded-full bg-gray-100">
                    <ImageWithFallback
                      src={promo.image}
                      alt={promo.label}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="min-w-0">
                    <p className="text-[12px] text-gray-500">{promo.label}</p>
                    <p className="line-clamp-1 text-[13px] font-semibold text-gray-950 group-hover:underline">
                      {promo.title}
                    </p>
                  </div>
                </Link>
              ))}
            </div>

            <div className="flex items-center gap-2 pl-2">
              <button
                type="button"
                aria-label="Show previous stories"
                onClick={showPrevPromo}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-300 text-gray-600 transition-colors hover:border-black hover:text-black"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                aria-label="Show next stories"
                onClick={showNextPromo}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-300 text-gray-600 transition-colors hover:border-black hover:text-black"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          {/* =================================================
              1. TOP BAND — 3 columns
                 LEFT   : feature story + Related
                 CENTRE : lead story + Related
                 RIGHT  : Today's News + Latest list
          ================================================= */}

          <section className="grid grid-cols-1 items-stretch gap-0 border border-gray-200 md:grid-cols-2 lg:grid-cols-12">
            {/* ---------- LEFT: feature story ---------- */}

            <div className="flex flex-col border-b border-gray-200 p-6 lg:col-span-4 lg:border-b-0 lg:border-r">
              <Link to={featureStory.path} className="group block">
                <div className="overflow-hidden rounded-md bg-gray-100">
                  <ImageWithFallback
                    src={featureStory.image}
                    alt={featureStory.title}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                  />
                </div>

                <h2 className="mt-5 line-clamp-3 text-[26px] font-extrabold leading-[1.12] text-gray-950 group-hover:underline md:text-[28px]">
                  {featureStory.title}
                </h2>

                <p className="mt-2 line-clamp-3 text-[14px] leading-[1.5] text-gray-600">
                  {featureStory.lede}
                </p>
              </Link>

              <div className="mt-auto">
                <RelatedBox items={relatedFeature} />
              </div>
            </div>

            {/* ---------- CENTRE: lead story ---------- */}

            <div className="flex flex-col border-b border-gray-200 p-6 md:border-r lg:col-span-4 lg:border-b-0 lg:border-r">
              <Link to={leadStory.path} className="group block">
                <div className="overflow-hidden rounded-md bg-gray-100">
                  <ImageWithFallback
                    src={businessNyseTrading}
                    alt={leadStory.title}
                    className="aspect-[3/2] w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                  />
                </div>

                <h2 className="mt-5 line-clamp-3 text-[24px] font-extrabold leading-[1.15] text-gray-950 group-hover:underline md:text-[26px]">
                  {leadStory.title}
                </h2>

                <p className="mt-2 line-clamp-3 text-[14px] leading-[1.5] text-gray-600">
                  {leadStory.lede}
                </p>
              </Link>

              <div className="mt-auto">
                <RelatedBox items={relatedLead} />
              </div>
            </div>

            {/* ---------- RIGHT: today's news + latest ---------- */}

            <aside className="flex flex-col p-6 md:col-span-2 lg:col-span-4">
              <div className="flex items-center justify-between">
                <h2 className="text-[15px] font-extrabold text-gray-950">
                  Today's News
                </h2>

                <button
                  type="button"
                  onClick={scrollToLatestFeed}
                  className="border border-gray-300 px-3 py-1 text-[11px] font-semibold text-gray-700 hover:border-black hover:text-black"
                >
                  Explore More
                </button>
              </div>

              <ul className="mt-4 divide-y divide-gray-200">
                {todaysNews.map((story) => (
                  <li key={story.id}>
                    <Link
                      to={story.path}
                      className="group flex items-start gap-3 py-4"
                    >
                      <div className="h-[64px] w-[96px] shrink-0 overflow-hidden rounded-md bg-gray-100">
                        <ImageWithFallback
                          src={story.image}
                          alt={story.title}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <Kicker>{story.label}</Kicker>
                        <p className="mt-1 line-clamp-2 text-[14px] font-bold leading-[1.3] text-gray-950 group-hover:underline">
                          {story.title}
                        </p>
                        <div className="mt-1">
                          <TimeStamp>{story.when}</TimeStamp>
                        </div>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="mt-8 border-t border-gray-200 pt-6">
                <div className="flex items-center justify-between">
                  <h2 className="font-serif text-[20px] font-bold text-red-600">
                    Latest
                  </h2>

                  <span className="text-[11px] font-semibold text-gray-400">
                    Business Desk
                  </span>
                </div>

                <ul className="mt-4 divide-y divide-gray-200">
                  {latestNewsStories.map((item) => (
                    <li key={item.id}>
                      <Link
                        to={item.path}
                        className="group flex items-start gap-3 py-3.5"
                      >
                        <span className="w-24 shrink-0 pt-0.5 text-[11px] font-semibold text-red-600">
                          {item.when}
                        </span>

                        <span className="text-[14px] font-semibold leading-[1.3] text-gray-950 group-hover:underline line-clamp-2">
                          {item.title}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={scrollToLatestFeed}
                  className="mt-2 flex w-full items-center justify-end gap-1 text-[12px] font-semibold text-gray-600 hover:underline"
                >
                  See all latest
                  <ChevronRight size={12} />
                </button>
              </div>
            </aside>
          </section>

          {/* AD 1 of 4 — below the top band */}
          <PrideTimesAd slot={AD_SLOTS.topBand} />

          {/* =================================================
              2. INTERVIEW ROW — image left, story right
          ================================================= */}

          <section className="mt-0 grid grid-cols-1 items-stretch gap-0 border-x border-b border-gray-200 lg:grid-cols-12">
            <Link
              to={interviewStory.href}
              className="group block overflow-hidden bg-gray-100 lg:col-span-6"
            >
              <ImageWithFallback
                src={interviewStory.image}
                alt={interviewStory.title}
                className="aspect-[16/9] w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
              />
            </Link>

            <div className="flex flex-col justify-center p-5 lg:col-span-6 lg:p-6">
              <Kicker>{interviewStory.label}</Kicker>

              <Link to={interviewStory.href} className="group block">
                <h2 className="mt-2 line-clamp-3 text-[26px] font-extrabold leading-[1.15] text-gray-950 group-hover:underline md:text-[30px]">
                  {interviewStory.title}
                </h2>

                <p className="mt-2.5 line-clamp-3 text-[14px] leading-[1.55] text-gray-600">
                  {interviewStory.lede}
                </p>
              </Link>

              <div className="mt-4 space-y-2.5 border-t border-gray-200 pt-4">
                <Link to={interviewRelated.href} className="group block">
                  <span className="block text-[14px] font-bold leading-[1.3] text-gray-950 group-hover:underline line-clamp-2">
                    {interviewRelated.title}
                  </span>
                </Link>
                {todaysNews.slice(0, 2).map((extra) => (
                  <Link key={extra.id} to={extra.href} className="group block border-t border-gray-100 pt-2">
                    <span className="block text-[13px] font-semibold leading-[1.3] text-gray-700 group-hover:text-black group-hover:underline line-clamp-1">
                      {extra.title}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </section>

          {/* =================================================
              3. TRENDING NOW — image cards, expandable
          ================================================= */}

          <section className="mt-16 mb-16">
            <SectionHeader
              title="Trending Now"
              onClick={
                trendingHasMore
                  ? () => setShowAllTrending((value) => !value)
                  : undefined
              }
              linkText={showAllTrending ? "Show less" : "View all"}
            />

            <div className="grid grid-cols-1 items-stretch gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
              {trendingStrip.map((story) => (
                <Link
                  key={story.id}
                  to={story.path}
                  className="group flex h-full flex-col"
                >
                  <div className="overflow-hidden rounded-md bg-gray-100">
                    <ImageWithFallback
                      src={story.image}
                      alt={story.title}
                      className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="mt-2.5 flex flex-1 flex-col">
                    <Kicker>{story.label}</Kicker>

                    <h3 className="mt-1 line-clamp-2 min-h-[2.56em] text-[16px] font-bold leading-[1.28] text-gray-950 group-hover:underline">
                      {story.title}
                    </h3>

                    <div className="mt-auto pt-1.5">
                      <TimeStamp>{story.when}</TimeStamp>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* AD 2 of 4 — after Trending Now */}
          <PrideTimesAd slot={AD_SLOTS.inArticle} format="fluid" layout="in-article" />

          {/* =================================================
              4. GLOBAL INDUSTRY EDITION — one large story left,
                 stacked thumbnail rows right (homepage section module)
          ================================================= */}

          {industryLead && (
            <section
              aria-label="Global Industry Edition business headlines"
              className="mb-16"
            >
              <SectionHeader
                title={`${octEditionMeta.title} · ${octEditionMeta.edition} · ${octEditionMeta.date}`}
              />

              <div className="border-b border-gray-200 bg-white pb-6 pt-2">
                <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-0">
                  <Link
                    to={industryLead.path}
                    className="group flex flex-col lg:col-span-7 lg:border-r lg:border-gray-200 lg:pr-6"
                  >
                    <div className="overflow-hidden bg-gray-100">
                      <ImageWithFallback
                        src={industryLead.image}
                        alt={industryLead.title}
                        className="aspect-[16/9] w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                      />
                    </div>

                    <div className="mt-3.5">
                      <Kicker>{industryLead.label}</Kicker>

                      <h3 className="mt-1 line-clamp-2 font-serif text-[26px] font-bold leading-[1.12] text-gray-950 group-hover:underline md:text-[32px]">
                        {industryLead.title}
                      </h3>

                      <p className="mt-2 line-clamp-2 text-[15px] leading-[1.45] text-gray-600">
                        {industryLead.lede}
                      </p>
                    </div>
                  </Link>

                  <div className="lg:col-span-5 lg:pl-6">
                    <ul className="flex h-full flex-col justify-between gap-4">
                      {industryRest.map((story) => (
                        <li
                          key={story.id}
                          className="border-b border-gray-200 pb-3.5 last:border-b-0 last:pb-0"
                        >
                          <Link
                            to={story.path}
                            className="group flex items-start gap-3.5"
                          >
                            <div className="aspect-[16/10] w-[160px] shrink-0 overflow-hidden bg-gray-100 sm:w-[190px]">
                              <ImageWithFallback
                                src={story.image}
                                alt={story.title}
                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                              />
                            </div>

                            <div className="min-w-0 flex-1">
                              <span className="block text-[10px] font-bold uppercase tracking-wider text-[#ED1C24]">
                                {story.label}
                              </span>
                              <h4 className="mt-0.5 line-clamp-2 font-serif text-[16px] font-bold leading-[1.22] text-gray-950 group-hover:underline sm:text-[17px]">
                                {story.title}
                              </h4>
                              <p className="mt-1 line-clamp-2 text-[12px] leading-[1.4] text-gray-600">
                                {story.lede}
                              </p>
                            </div>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* =================================================
              5. NUMBERS AT A GLANCE
          ================================================= */}

          <NumbersAtAGlance
            items={businessGlance}
            subtitle={`${octEditionMeta.edition} · ${octEditionMeta.date}`}
          />

          {/* =================================================
              6. MARKETS + EDITOR'S PICK
          ================================================= */}

          <section className="mb-16 grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
            <div className="bg-black p-6 text-white lg:col-span-5">
              <div className="flex items-center justify-between border-b border-white/20 pb-2">
                <h2 className="text-[13px] font-extrabold uppercase tracking-[0.04em]">
                  Markets
                </h2>

                <div className="flex gap-3">
                  {(["Indices", "Crypto"] as const).map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setActiveMarketTab(tab)}
                      className={`text-[10px] font-semibold uppercase tracking-wide ${activeMarketTab === tab
                        ? "text-white underline underline-offset-4"
                        : "text-gray-500 hover:text-gray-200"
                        }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>

              <div className="divide-y divide-white/10">
                {earningsWatch.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between py-3.5"
                  >
                    <div className="flex min-w-0 items-center gap-2">
                      {logoFor(item.id)}
                      <div className="min-w-0">
                        <span className="block text-[12px] font-semibold text-gray-100">
                          {item.name}
                        </span>
                        <span className="block text-[11px] text-gray-500">
                          {item.note}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="text-[12px] tabular-nums text-gray-300">
                        {item.price}
                      </span>
                      <ChangeChip change={item.change} up={item.up} />
                    </div>
                  </div>
                ))}
              </div>

              <Link
                to="/markets"
                className="mt-2 flex w-fit items-center gap-1 text-[10px] font-bold uppercase tracking-wide text-white hover:underline"
              >
                View all markets
                <ArrowRight size={10} />
              </Link>
            </div>

            <div className="lg:col-span-7">
              <SectionHeader
                title="Editor's Pick"
                link="/markets"
                linkText="Explore more"
              />

              <Link
                to={editorsPick.path}
                className="group grid grid-cols-1 items-start gap-8 sm:grid-cols-2"
              >
                <div className="overflow-hidden rounded-md bg-gray-100">
                  <ImageWithFallback
                    src={editorsPick.image}
                    alt={editorsPick.title}
                    className="aspect-[3/2] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>

                <div>
                  <Kicker>{editorsPick.label}</Kicker>

                  <h3 className="mt-1.5 line-clamp-3 text-[20px] font-bold leading-[1.22] text-gray-950 group-hover:underline">
                    {editorsPick.title}
                  </h3>

                  <p className="mt-2 line-clamp-3 text-[13px] leading-[1.5] text-gray-500">
                    {editorsPick.lede}
                  </p>
                </div>
              </Link>
            </div>
          </section>

          {/* =================================================
              7. LATEST NEWS (numbered list) — homepage pattern
          ================================================= */}

          <section aria-label="Latest news" className="mb-16">
            <SectionHeader
              title="Latest News"
              onClick={scrollToLatestFeed}
              linkText="See all"
            />

            <ol className="grid grid-cols-1 items-stretch gap-x-10 md:grid-cols-2 lg:grid-cols-3">
              {maCards.slice(0, 6).map((story, index) => (
                <li key={story.id} className="border-b border-gray-200">
                  <Link
                    to={story.path}
                    className="group flex h-full gap-4 py-5"
                  >
                    <span className="w-6 shrink-0 text-[22px] font-extrabold leading-none tabular-nums text-gray-300">
                      {index + 1}
                    </span>

                    <div className="min-w-0">
                      <Kicker>
                        {story.label}
                        {story.location ? ` · ${story.location}` : ""}
                      </Kicker>

                      <span className="mt-1 line-clamp-2 block text-[15px] font-bold leading-[1.3] text-gray-950 group-hover:underline">
                        {story.title}
                      </span>
                    </div>
                  </Link>
                </li>
              ))}
            </ol>
          </section>

          {/* =================================================
              8. GLOBAL CORPORATE NEWS DIGEST — EDITION 1: M&A
          ================================================= */}

          <section
            aria-label="Global Corporate News Digest Edition 1: Mergers and Acquisitions"
            className="mb-16"
          >
            <SectionHeader
              title={`Global Corporate News Digest · ${maEdition1Meta.edition} · Headlines by Industry`}
              link="/mergers-acquisitions"
              linkText="M&A Hub"
            />

            <p className="-mt-2 mb-8 max-w-3xl text-[14px] leading-[1.5] text-gray-500">
              {maEdition1Meta.subtitle}{" "}
              <span className="text-gray-400">
                {maEdition1Meta.prepared}. {maEdition1Meta.note}
              </span>
            </p>

            {maLead && (
              <Link
                to={maEdition1ArticlePath(maLead)}
                className="group mb-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12"
              >
                <div className="overflow-hidden rounded-md bg-gray-100 lg:col-span-7">
                  <ImageWithFallback
                    src={maLead.image}
                    alt={maLead.title}
                    className="aspect-[16/9] max-h-[300px] w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                  />
                </div>

                <div className="lg:col-span-5">
                  <Kicker>
                    {maLead.section} | {maEdition1Meta.edition}
                  </Kicker>

                  <h3 className="mt-1.5 line-clamp-3 font-serif text-[26px] font-bold leading-[1.12] tracking-tight text-gray-950 group-hover:underline md:text-[32px]">
                    {maLead.title}
                  </h3>

                  <p className="mt-3 line-clamp-4 font-serif text-[14px] leading-[1.55] text-gray-700">
                    {maLead.lede}
                  </p>

                  <div className="mt-4 flex items-center gap-3 border-t border-gray-300 pt-3 text-[12px]">
                    <span className="flex items-center gap-1.5 text-gray-600">
                      <Clock size={13} /> 2 hours ago
                    </span>
                    <span className="text-gray-400">|</span>
                    <span className="font-semibold text-[#b91c1c] group-hover:underline">
                      Read More &rarr;
                    </span>
                  </div>
                </div>
              </Link>
            )}

            {maIndustries.map((group) => {
              const stories = group.stories.slice(
                0,
                Math.floor(group.stories.length / 4) * 4 || 4
              );

              return (
                <div key={group.name} className="mb-12">
                  <div className="mb-6 flex items-baseline justify-between border-b border-gray-200 pb-2">
                    <h3 className="text-[18px] font-extrabold text-gray-950">
                      {group.name}
                    </h3>

                    <span className="text-[11px] font-semibold text-gray-400">
                      {stories.length} stories
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
                    {stories.map((story) => {
                      const chip = maValueChip(story);

                      return (
                        <Link
                          key={story.id}
                          to={maEdition1ArticlePath(story)}
                          className="group flex h-full flex-col"
                        >
                          <div className="overflow-hidden rounded-md bg-gray-100">
                            <ImageWithFallback
                              src={story.image}
                              alt={story.title}
                              className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                            />
                          </div>

                          {chip && (
                            <span className="mt-2.5 inline-block text-[11px] font-bold text-red-600">
                              {chip.value}
                            </span>
                          )}

                          <h4 className="mt-1 line-clamp-2 text-[16px] font-bold leading-[1.28] text-gray-950 group-hover:underline">
                            {story.title}
                          </h4>

                          <p className="mt-2 line-clamp-2 text-[13px] leading-[1.5] text-gray-500">
                            {story.lede}
                          </p>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              );
            })}

            {/* DEAL STATUS TRACKER */}

            <details className="group border border-gray-200">
              <summary className="cursor-pointer list-none px-4 py-3 text-[13px] font-bold text-gray-950 hover:bg-gray-50">
                Deal status table (as of the early August 2026 tracker update)
              </summary>

              <div className="overflow-x-auto border-t border-gray-200">
                <table className="w-full text-left text-[13px]">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-3 py-2 text-[11px] font-bold uppercase tracking-wide text-gray-500">Deal</th>
                      <th className="px-3 py-2 text-[11px] font-bold uppercase tracking-wide text-gray-500">Value</th>
                      <th className="px-3 py-2 text-[11px] font-bold uppercase tracking-wide text-gray-500">Announced</th>
                      <th className="px-3 py-2 text-[11px] font-bold uppercase tracking-wide text-gray-500">Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    {maEdition1DealTable.map((row) => (
                      <tr key={row.deal} className="border-t border-gray-100">
                        <td className="px-3 py-2.5 font-bold text-gray-950">{row.deal}</td>
                        <td className="px-3 py-2.5 text-gray-700">{row.value}</td>
                        <td className="px-3 py-2.5 text-gray-700">{row.announced}</td>
                        <td className="px-3 py-2.5 text-gray-700">{row.status}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="border-t border-gray-200 px-4 py-3 text-[11px] text-gray-400">
                {maEdition1Sources}
              </p>
            </details>
          </section>

          {/* AD 3 of 4 — after the M&A digest */}
          <PrideTimesAd slot={AD_SLOTS.digest} format="fluid" layoutKey="-ef+6k-30-ac+ty" />

          {/* =================================================
              9. MORE BUSINESS NEWS FEED + MAGAZINE
          ================================================= */}

          <section className="mb-16">
            <SectionHeader
              title="More Business News"
              onClick={scrollToLatestFeed}
              linkText="See all"
            />

            <div className="mt-6 grid grid-cols-1 gap-12 lg:grid-cols-[1.9fr_0.7fr]">
              <div ref={newsListRef} className="scroll-mt-24 min-w-0">
                <div className="no-scrollbar mb-1 flex items-center gap-5 overflow-x-auto border-b border-gray-200 pb-3">
                  {latestNewsTabs.map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => selectTab(tab)}
                      className={`whitespace-nowrap text-[11px] font-bold uppercase tracking-wide transition-colors ${activeNewsTab === tab
                        ? "border-b-2 border-black pb-1 text-black"
                        : "pb-1 text-gray-400 hover:text-gray-800"
                        }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>

                <div className="divide-y divide-gray-200">
                  {latestStories.length === 0 && (
                    <p className="py-6 text-[12px] text-gray-400">
                      No stories in this category yet.
                    </p>
                  )}

                  {latestStories.map((story) => (
                    <Link
                      key={story.id}
                      to={story.path}
                      className="group grid grid-cols-[110px_1fr] items-start gap-4 py-7 sm:grid-cols-[200px_1fr] sm:gap-6"
                    >
                      <div className="h-[80px] w-full overflow-hidden rounded-md bg-gray-100 sm:h-[126px]">
                        <ImageWithFallback
                          src={story.image}
                          alt={story.title}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-x-2">
                          <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-red-600">
                            {story.label}
                          </span>

                          {story.location && (
                            <>
                              <span className="text-[10px] text-gray-300">•</span>
                              <span className="inline-flex items-center gap-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-gray-400">
                                <MapPin size={9} />
                                {story.location}
                              </span>
                            </>
                          )}
                        </div>

                        <h3 className="mt-1 line-clamp-2 text-[16px] font-bold leading-[1.25] text-gray-950 group-hover:underline sm:text-[21px]">
                          {story.title}
                        </h3>

                        <p className="mt-1.5 hidden text-[13px] leading-[1.5] text-gray-500 line-clamp-2 sm:block">
                          {story.lede}
                        </p>

                        <div className="mt-1.5">
                          <TimeStamp>
                            {story.when}
                            {story.readTime ? ` · ${story.readTime}` : ""}
                          </TimeStamp>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>

                {hasMore && (
                  <div className="mt-5 flex flex-col items-center gap-2 border-t border-gray-200 pt-5">
                    <button
                      type="button"
                      onClick={() =>
                        setVisibleCount((count) =>
                          Math.min(count + PAGE_SIZE, filteredStories.length)
                        )
                      }
                      className="border border-black px-6 py-2 text-[11px] font-bold uppercase tracking-[0.12em] text-black transition-colors hover:bg-black hover:text-white"
                    >
                      Show more stories
                    </button>

                    <span className="text-[10px] text-gray-400">
                      Showing {latestStories.length} of {filteredStories.length}
                    </span>
                  </div>
                )}
              </div>

              <div className="min-w-0">
                <div className="lg:sticky lg:top-24 lg:pt-1">
                  <SectionHeader title="Magazine" link="/magazine" />

                  <Link
                    to="/magazine"
                    className="group block overflow-hidden rounded-md bg-black"
                  >
                    <div className="overflow-hidden rounded-md">
                      <ImageWithFallback
                        src={magazinePreview.image}
                        alt={magazinePreview.title}
                        className="h-[210px] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                    </div>

                    <div className="p-4">
                      <span className="text-[9px] font-bold uppercase tracking-[0.14em] text-gray-500">
                        Pride Times Magazine
                      </span>

                      <h3 className="mt-1 line-clamp-2 text-[20px] font-extrabold leading-[1.2] text-white">
                        {magazinePreview.title}
                      </h3>

                      <p className="mt-1.5 text-[12px] leading-[1.5] text-gray-400">
                        {magazinePreview.subtitle}
                      </p>

                      <span className="mt-4 inline-flex items-center gap-1.5 border-b border-white/50 pb-1 text-[10px] font-bold uppercase tracking-wide text-white">
                        Read Digital Edition
                        <ArrowRight size={10} />
                      </span>
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {/* =================================================
              10. THE NUMBERS BEHIND THE HEADLINES
          ================================================= */}

          <section className="mb-16">
            <SectionHeader title="The Numbers Behind the Headlines" />

            <details className="group mb-4 border border-gray-200">
              <summary className="cursor-pointer list-none px-4 py-3 text-[13px] font-bold text-gray-950 hover:bg-gray-50">
                Corporate Earnings
              </summary>

              <div className="overflow-x-auto border-t border-gray-200">
                <table className="w-full text-left text-[13px]">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-3 py-2 text-[11px] font-bold uppercase tracking-wide text-gray-500">Company</th>
                      <th className="px-3 py-2 text-right text-[11px] font-bold uppercase tracking-wide text-gray-500">EPS</th>
                      <th className="px-3 py-2 text-right text-[11px] font-bold uppercase tracking-wide text-gray-500">vs Est.</th>
                      <th className="px-3 py-2 text-right text-[11px] font-bold uppercase tracking-wide text-gray-500">Revenue</th>
                      <th className="px-3 py-2 text-right text-[11px] font-bold uppercase tracking-wide text-gray-500">Result</th>
                    </tr>
                  </thead>

                  <tbody>
                    {earningsNews.map((e) => (
                      <tr key={e.ticker} className="border-t border-gray-100">
                        <td className="px-3 py-2.5">
                          <span className="font-bold text-gray-950">{e.company}</span>
                          <span className="ml-1.5 text-gray-400">({e.ticker})</span>
                        </td>
                        <td className="px-3 py-2.5 text-right text-gray-700">{e.eps}</td>
                        <td
                          className={`px-3 py-2.5 text-right ${e.status === "BEAT" ? "text-emerald-600" : "text-red-600"
                            }`}
                        >
                          {e.beat}
                        </td>
                        <td className="px-3 py-2.5 text-right text-gray-700">{e.revenue}</td>
                        <td className="px-3 py-2.5 text-right">
                          <span className={earningsBadge[e.status]}>{e.status}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </details>

            <details className="group border border-gray-200">
              <summary className="cursor-pointer list-none px-4 py-3 text-[13px] font-bold text-gray-950 hover:bg-gray-50">
                Deals &amp; Capital
              </summary>

              <div className="overflow-x-auto border-t border-gray-200">
                <table className="w-full text-left text-[13px]">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-3 py-2 text-[11px] font-bold uppercase tracking-wide text-gray-500">Acquirer</th>
                      <th className="px-3 py-2 text-[11px] font-bold uppercase tracking-wide text-gray-500">Target</th>
                      <th className="px-3 py-2 text-right text-[11px] font-bold uppercase tracking-wide text-gray-500">Value</th>
                      <th className="hidden px-3 py-2 text-[11px] font-bold uppercase tracking-wide text-gray-500 sm:table-cell">Sector</th>
                      <th className="px-3 py-2 text-right text-[11px] font-bold uppercase tracking-wide text-gray-500">Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    {maDeals.map((d) => (
                      <tr key={d.id} className="border-t border-gray-100">
                        <td className="px-3 py-2.5 font-bold text-gray-950">{d.acquirer}</td>
                        <td className="px-3 py-2.5 text-gray-700">{d.target}</td>
                        <td className="px-3 py-2.5 text-right font-bold text-gray-950">{d.value}</td>
                        <td className="hidden px-3 py-2.5 text-gray-500 sm:table-cell">{d.sector}</td>
                        <td className="px-3 py-2.5 text-right">
                          <span className={dealBadge[d.status]}>{d.status}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </details>
          </section>

          {/* AD 4 of 4 — bottom of page */}
          <PrideTimesAd slot={AD_SLOTS.bottom} />
        </main>
      </div>
    </div>
  );
}

export default BusinessNewsPage;
