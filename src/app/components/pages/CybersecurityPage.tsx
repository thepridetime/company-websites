import {
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Link } from "react-router";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
} from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import {
  octEditionArticles,
  octEditionArticlePath,
} from "../../data/octEditionData";
import {
  specialArticles,
  specialArticlePath,
} from "../../data/specialArticleData";
import CyberFallbackImg from "../../../imports/cyber-ops.png";
import { PrideTimesAd } from "../AdSenseSlots";

const SECTION_LABEL = "Cybersecurity";
const PAGE_SIZE = 8;
const PROMO_VISIBLE = 3;

/* =========================================================
   DATA (same sources as before)
   Oct 2026 edition Cybersecurity stories first, then special
   articles in the Cybersecurity section.
========================================================= */

type CyberItem = {
  id: string;
  href: string;
  title: string;
  lede: string;
  kicker: string;
  location?: string;
  image: string;
  publishedAt: string;
  readTime: string;
  keyFacts: { label: string; value: string }[];
};

const octCyberItems: CyberItem[] = octEditionArticles
  .filter((article) => article.industry === "Cybersecurity")
  .map((article) => ({
    id: article.id,
    href: octEditionArticlePath(article),
    title: article.title,
    lede: article.lede,
    kicker: article.industry,
    location: article.location,
    image: article.image,
    publishedAt: article.publishedAt,
    readTime: article.readTime,
    keyFacts: article.keyFacts,
  }));

const specialCyberItems: CyberItem[] = specialArticles
  .filter((article) => article.section === "Cybersecurity")
  .map((article) => ({
    id: article.id,
    href: specialArticlePath(article.id),
    title: article.title,
    lede: article.dek,
    kicker: article.category,
    location: undefined,
    image: article.image ?? CyberFallbackImg,
    publishedAt: article.publishedAt,
    readTime: article.readTime,
    keyFacts: article.keyFacts,
  }));

const cyberItems: CyberItem[] = [...octCyberItems, ...specialCyberItems];

/* ---------- Slot allocation ----------
   Stories are handed out in order so the same story (and image)
   is not reused across the top of the page. If the pool runs out,
   it wraps around so the layout never breaks.                    */

let cursor = 0;

function take(count: number): CyberItem[] {
  if (cyberItems.length === 0) return [];
  const out: CyberItem[] = [];
  for (let i = 0; i < count; i++) {
    out.push(cyberItems[cursor % cyberItems.length]);
    cursor += 1;
  }
  return out;
}

const [featureStory, leadStory] = take(2);
const relatedFeature = take(3);
const relatedLead = take(3);
const todaysNews = take(3);
const latestList = take(6);
const [interviewStory, interviewRelated] = take(2);
const trendingStrip = take(8);
const [editorsPick, ...editorsPickRelated] = take(3);

const promoLabels = [
  "Top Story",
  "Trending Now",
  "Editor's Pick",
  "Latest",
  "Today's News",
  "Deep Dive",
];
const promoStories = take(promoLabels.length);
const newsletterPromos = promoLabels.map((label, i) => ({
  label,
  story: promoStories[i],
}));

const categoryTabs = [
  "All",
  ...Array.from(new Set(cyberItems.map((item) => item.kicker))),
];

/* =========================================================
   SMALL UI PIECES (identical to the homepage)
========================================================= */

function SectionHeader({
  title,
  link,
  linkText = "View All",
}: {
  title: string;
  link?: string;
  linkText?: string;
}) {
  return (
    <div className="mb-4 flex items-baseline justify-between border-t-[3px] border-black pt-2">
      <h2 className="text-[13px] font-extrabold uppercase tracking-[0.04em] text-gray-950">
        {title}
      </h2>

      {link && (
        <Link
          to={link}
          className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wide text-red-600 hover:underline"
        >
          {linkText}
          <ArrowRight size={10} />
        </Link>
      )}
    </div>
  );
}

function Kicker({ children }: { children: ReactNode }) {
  return (
    <span className="block text-[11px] font-bold uppercase tracking-[0.08em] text-red-600">
      {children}
    </span>
  );
}

function TimeStamp({ children }: { children: ReactNode }) {
  return (
    <span className="flex items-center gap-1 text-[11px] text-gray-400">
      <Clock size={9} />
      {children}
    </span>
  );
}

function RelatedBox({ items }: { items: CyberItem[] }) {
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
              <div className="text-[10px] font-bold uppercase tracking-wide text-red-600">
                {item.kicker}
              </div>
              <h4 className="mt-0.5 line-clamp-2 text-[13px] font-bold leading-[1.3] text-gray-950 hover:underline">
                {item.title}
              </h4>
              <div className="mt-1 text-[10px] text-gray-400">
                {item.publishedAt}
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* =========================================================
   CYBERSECURITY PAGE
========================================================= */

export function CybersecurityPage() {
  const [activeTab, setActiveTab] = useState("All");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [promoStart, setPromoStart] = useState(0);
  const feedRef = useRef<HTMLDivElement | null>(null);

  const visiblePromos = Array.from(
    { length: Math.min(PROMO_VISIBLE, newsletterPromos.length) },
    (_, i) => newsletterPromos[(promoStart + i) % newsletterPromos.length]
  );

  const showPrevPromo = () =>
    setPromoStart(
      (start) => (start - 1 + newsletterPromos.length) % newsletterPromos.length
    );
  const showNextPromo = () =>
    setPromoStart((start) => (start + 1) % newsletterPromos.length);

  const filteredItems = useMemo(
    () =>
      activeTab === "All"
        ? cyberItems
        : cyberItems.filter((item) => item.kicker === activeTab),
    [activeTab]
  );

  const visibleItems =
    activeTab === "All"
      ? filteredItems.slice(0, visibleCount)
      : filteredItems;

  const hasMore = activeTab === "All" && visibleCount < filteredItems.length;

  const selectTab = (tab: string) => {
    setActiveTab(tab);
    setVisibleCount(PAGE_SIZE);
  };

  const scrollToFeed = (tab = "All") => {
    selectTab(tab);
    window.requestAnimationFrame(() => {
      feedRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const keyFacts = leadStory?.keyFacts ?? [];

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 antialiased">
      <div className="w-full px-4 md:px-6 xl:px-8">
        <main className="pb-16 pt-4 md:pt-6">
          {/* =================================================
              PAGE TITLE
          ================================================= */}
          <header className="mb-5 border-t-[3px] border-black pt-3">
            <div className="flex flex-col gap-2 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <Kicker>Security &amp; Infrastructure</Kicker>
                <h1 className="mt-1 text-[30px] font-extrabold leading-[1.1] text-gray-950 md:text-[40px]">
                  {SECTION_LABEL}
                </h1>
                <p className="mt-2 text-[13px] leading-[1.5] text-gray-500">
                  Cyber threats, vulnerabilities, AI security and
                  infrastructure protection from The Pride Times.
                </p>
              </div>

              <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-gray-400">
                Cybersecurity Desk · Edited by Sagar Kumar
              </span>
            </div>
          </header>

          {cyberItems.length === 0 && (
            <p className="py-10 text-center text-[12px] text-gray-400">
              No cybersecurity stories yet.
            </p>
          )}

          {cyberItems.length > 0 && (
            <>
              {/* =================================================
                  0. PROMO STRIP
              ================================================= */}
              <div className="mb-5 flex items-stretch gap-6 border-y border-gray-200 py-3">
                <div className="grid min-w-0 flex-1 grid-cols-1 gap-6 md:grid-cols-3">
                  {visiblePromos.map(({ label, story }) => (
                    <Link
                      key={label}
                      to={story.href}
                      className="group flex items-center gap-3"
                    >
                      <div className="h-11 w-11 shrink-0 overflow-hidden rounded-full bg-gray-100">
                        <ImageWithFallback
                          src={story.image}
                          alt={label}
                          className="h-full w-full object-cover"
                        />
                      </div>

                      <div className="min-w-0">
                        <p className="text-[12px] text-gray-500">{label}</p>
                        <p className="line-clamp-1 text-[13px] font-semibold text-gray-950 group-hover:underline">
                          {story.title}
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
                     RIGHT  : Today's News + Latest
              ================================================= */}
              <section className="grid grid-cols-1 items-stretch gap-0 border border-gray-200 md:grid-cols-2 lg:grid-cols-12">
                {/* LEFT */}
                <div className="flex flex-col border-b border-gray-200 p-6 lg:col-span-4 lg:border-b-0 lg:border-r">
                  <Link to={featureStory.href} className="group block">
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

                {/* CENTRE */}
                <div className="flex flex-col border-b border-gray-200 p-6 md:border-r lg:col-span-4 lg:border-b-0 lg:border-r">
                  <Link to={leadStory.href} className="group block">
                    <div className="overflow-hidden rounded-md bg-gray-100">
                      <ImageWithFallback
                        src={leadStory.image}
                        alt={leadStory.title}
                        loading="eager"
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

                {/* RIGHT */}
                <aside className="flex flex-col p-6 md:col-span-2 lg:col-span-4">
                  <div className="flex items-center justify-between">
                    <h2 className="text-[15px] font-extrabold text-gray-950">
                      Today's News
                    </h2>

                    <button
                      type="button"
                      onClick={() => scrollToFeed("All")}
                      className="border border-gray-300 px-3 py-1 text-[11px] font-semibold text-gray-700 hover:border-black hover:text-black"
                    >
                      Explore More
                    </button>
                  </div>

                  <ul className="mt-4 divide-y divide-gray-200">
                    {todaysNews.map((story) => (
                      <li key={story.id}>
                        <Link
                          to={story.href}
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
                            <Kicker>{story.kicker}</Kicker>
                            <p className="mt-1 line-clamp-2 text-[14px] font-bold leading-[1.3] text-gray-950 group-hover:underline">
                              {story.title}
                            </p>
                            <div className="mt-1">
                              <TimeStamp>{story.publishedAt}</TimeStamp>
                            </div>
                          </div>
                        </Link>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 border-t border-gray-200 pt-6">
                    <h2 className="font-serif text-[20px] font-bold text-red-600">
                      Latest
                    </h2>

                    <ul className="mt-4 divide-y divide-gray-200">
                      {latestList.map((story) => (
                        <li key={story.id}>
                          <Link
                            to={story.href}
                            className="group flex items-start gap-3 py-3.5"
                          >
                            <span className="w-14 shrink-0 pt-0.5 text-[11px] font-semibold text-red-600">
                              {story.publishedAt}
                            </span>

                            <span className="line-clamp-2 text-[14px] font-semibold leading-[1.3] text-gray-950 group-hover:underline">
                              {story.title}
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>

                    <button
                      type="button"
                      onClick={() => scrollToFeed("All")}
                      className="mt-2 flex w-full items-center justify-end gap-1 text-[12px] font-semibold text-gray-600 hover:underline"
                    >
                      See all latest
                      <ChevronRight size={12} />
                    </button>
                  </div>
                </aside>
              </section>

              {/* =================================================
                  2. INTERVIEW ROW — image left, story right
              ================================================= */}
              <section className="grid grid-cols-1 items-stretch gap-0 border-x border-b border-gray-200 lg:grid-cols-12">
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

                <div className="flex flex-col justify-center p-6 lg:col-span-6 lg:p-12">
                  <Kicker>{interviewStory.kicker}</Kicker>

                  <Link to={interviewStory.href} className="group block">
                    <h2 className="mt-2 line-clamp-3 text-[28px] font-extrabold leading-[1.15] text-gray-950 group-hover:underline md:text-[32px]">
                      {interviewStory.title}
                    </h2>

                    <p className="mt-3 line-clamp-3 text-[15px] leading-[1.55] text-gray-600">
                      {interviewStory.lede}
                    </p>
                  </Link>

                  <div className="mt-8 border-t border-gray-200 pt-6">
                    <Link to={interviewRelated.href} className="group block">
                      <span className="line-clamp-2 block text-[15px] font-bold leading-[1.3] text-gray-950 group-hover:underline">
                        {interviewRelated.title}
                      </span>
                    </Link>
                  </div>
                </div>
              </section>

              {/* =================================================
                  3. TRENDING NOW — 4 image cards
              ================================================= */}
              <section className="mb-16 mt-16">
                <SectionHeader title="Trending Now" />

                <div className="grid grid-cols-1 items-stretch gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
                  {trendingStrip.map((story) => (
                    <Link
                      key={story.id}
                      to={story.href}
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
                        <Kicker>{story.kicker}</Kicker>

                        <h3 className="mt-1 line-clamp-2 min-h-[2.56em] text-[16px] font-bold leading-[1.28] text-gray-950 group-hover:underline">
                          {story.title}
                        </h3>

                        <div className="mt-auto pt-1.5">
                          <TimeStamp>{story.publishedAt}</TimeStamp>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>

               <PrideTimesAd variant="first" className="my-8" />

              {/* =================================================
                  4. LATEST FEED (tabs + Show more) + SIDEBAR
              ================================================= */}
              <section aria-label="Latest cybersecurity news" className="mb-16">
                <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.9fr_0.7fr]">
                  <div ref={feedRef} className="min-w-0 scroll-mt-24">
                    <SectionHeader title={`Latest ${SECTION_LABEL} News`} />

                    <div className="no-scrollbar mb-1 flex items-center gap-5 overflow-x-auto border-b border-gray-200 pb-3">
                      {categoryTabs.map((tab) => (
                        <button
                          key={tab}
                          type="button"
                          onClick={() => selectTab(tab)}
                          className={`whitespace-nowrap text-[11px] font-bold uppercase tracking-wide transition-colors ${
                            activeTab === tab
                              ? "border-b-2 border-black pb-1 text-black"
                              : "pb-1 text-gray-400 hover:text-gray-800"
                          }`}
                        >
                          {tab}
                        </button>
                      ))}
                    </div>

                    <div className="divide-y divide-gray-200">
                      {visibleItems.length === 0 && (
                        <p className="py-6 text-[12px] text-gray-400">
                          No stories in this category yet.
                        </p>
                      )}

                      {visibleItems.map((item) => (
                        <Link
                          key={item.id}
                          to={item.href}
                          className="group grid grid-cols-[110px_1fr] items-start gap-4 py-7 sm:grid-cols-[200px_1fr] sm:gap-6"
                        >
                          <div className="h-[80px] w-full overflow-hidden bg-gray-100 sm:h-[126px]">
                            <ImageWithFallback
                              src={item.image}
                              alt={item.title}
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                          </div>

                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-x-2">
                              <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-red-600">
                                {item.kicker}
                              </span>

                              {item.location && (
                                <>
                                  <span className="text-[10px] text-gray-300">
                                    •
                                  </span>
                                  <span className="inline-flex items-center gap-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-gray-400">
                                    <MapPin size={9} />
                                    {item.location}
                                  </span>
                                </>
                              )}
                            </div>

                            <h3 className="mt-1 line-clamp-2 text-[16px] font-bold leading-[1.25] text-gray-950 group-hover:underline sm:text-[21px]">
                              {item.title}
                            </h3>

                            <p className="mt-1.5 hidden text-[13px] leading-[1.5] text-gray-500 line-clamp-2 sm:block">
                              {item.lede}
                            </p>

                            <div className="mt-1.5">
                              <TimeStamp>
                                {item.publishedAt} · {item.readTime}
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
                              Math.min(count + PAGE_SIZE, filteredItems.length)
                            )
                          }
                          className="border border-black px-6 py-2 text-[11px] font-bold uppercase tracking-[0.12em] text-black transition-colors hover:bg-black hover:text-white"
                        >
                          Show more stories
                        </button>

                        <span className="text-[10px] text-gray-400">
                          Showing {visibleItems.length} of {filteredItems.length}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Sidebar: numbers + browse by category */}
                  <div className="min-w-0">
                    <div className="lg:sticky lg:top-24 lg:pt-1">
                      <SectionHeader title="Numbers at a Glance" />

                      <div className="grid grid-cols-2 gap-x-4 gap-y-5">
                        {[
                          { label: "Total stories", value: cyberItems.length },
                          { label: "Edition stories", value: octCyberItems.length },
                          { label: "Special articles", value: specialCyberItems.length },
                          { label: "Categories", value: categoryTabs.length - 1 },
                        ].map((stat) => (
                          <div key={stat.label}>
                            <div className="text-[28px] font-extrabold leading-none tabular-nums text-gray-950">
                              {stat.value}
                            </div>
                            <div className="mt-1.5 text-[12px] text-gray-500">
                              {stat.label}
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="mt-10">
                        <SectionHeader title="Browse by Category" />

                        <div className="divide-y divide-gray-200">
                          {categoryTabs
                            .filter((tab) => tab !== "All")
                            .map((tab) => {
                              const count = cyberItems.filter(
                                (item) => item.kicker === tab
                              ).length;

                              return (
                                <button
                                  key={tab}
                                  type="button"
                                  onClick={() => scrollToFeed(tab)}
                                  className="flex w-full items-center justify-between py-3 text-left"
                                >
                                  <span className="text-[12px] font-extrabold uppercase tracking-[0.08em] text-gray-950 hover:underline">
                                    {tab}
                                  </span>
                                  <span className="text-[10px] font-bold uppercase tracking-wide text-red-600">
                                    {count} {count === 1 ? "story" : "stories"}
                                  </span>
                                </button>
                              );
                            })}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* =================================================
                  5. KEY FIGURES + EDITOR'S PICK
              ================================================= */}
              <section className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
                {keyFacts.length > 0 && (
                  <div className="bg-black p-6 text-white lg:col-span-5">
                    <div className="flex items-center justify-between border-b border-white/20 pb-2">
                      <h2 className="text-[13px] font-extrabold uppercase tracking-[0.04em]">
                        Key Figures
                      </h2>
                      <span className="text-[10px] font-semibold uppercase tracking-wide text-gray-500">
                        {keyFacts.length} facts
                      </span>
                    </div>

                    <div className="divide-y divide-white/10">
                      {keyFacts.map((fact) => (
                        <div
                          key={fact.label}
                          className="flex items-start justify-between gap-4 py-3.5"
                        >
                          <span className="text-[12px] font-semibold text-gray-100">
                            {fact.label}
                          </span>
                          <span className="text-right text-[12px] tabular-nums text-gray-300">
                            {fact.value}
                          </span>
                        </div>
                      ))}
                    </div>

                    <Link
                      to={leadStory.href}
                      className="mt-2 flex w-fit items-center gap-1 text-[10px] font-bold uppercase tracking-wide text-white hover:underline"
                    >
                      Read the full story
                      <ArrowRight size={10} />
                    </Link>
                  </div>
                )}

                {editorsPick && (
                  <div
                    className={
                      keyFacts.length > 0 ? "lg:col-span-7" : "lg:col-span-12"
                    }
                  >
                    <SectionHeader title="Editor's Pick" />

                    <Link
                      to={editorsPick.href}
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
                        <Kicker>{editorsPick.kicker}</Kicker>

                        <h3 className="mt-1.5 line-clamp-3 text-[20px] font-bold leading-[1.22] text-gray-950 group-hover:underline">
                          {editorsPick.title}
                        </h3>

                        <p className="mt-2 line-clamp-3 text-[13px] leading-[1.5] text-gray-500">
                          {editorsPick.lede}
                        </p>
                      </div>
                    </Link>
                  </div>
                )}
              </section>
            </>
          )}

          <PrideTimesAd variant="first" className="my-8" />
        </main>
      </div>

      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        html { scroll-behavior: smooth; }
        ::selection { background: rgba(227, 27, 35, 0.12); color: inherit; }
      `}</style>
    </div>
  );
}

export default CybersecurityPage;