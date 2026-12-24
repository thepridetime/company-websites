import { useState } from "react";
import { Link, useNavigate } from "react-router";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  Crown,
  Eye,
  Globe,
} from "lucide-react";
import {
  TECH_VERTICAL_META,
  getTechVerticalArticles,
  type TechVerticalKey,
} from "../../data/techVerticalsData";
import { PrideTimesAd } from "./HomePage";

export function TechVerticalPage({ vertical }: { vertical: TechVerticalKey }) {
  const navigate = useNavigate();
  const meta = TECH_VERTICAL_META[vertical];
  const articles = getTechVerticalArticles(vertical);

  const [slide, setSlide] = useState(0);
  const [selectedTab, setSelectedTab] = useState("All");

  const slides = articles.slice(0, 3);
  const lead = slides[slide % Math.max(slides.length, 1)];
  const topStories = articles.slice(1, 4);
  const latestStrip = articles.slice(0, 4);

  const filteredGrid =
    selectedTab === "All"
      ? articles
      : articles.filter((item) => item.category === selectedTab);

  const changeSlide = (delta: number) =>
    setSlide((prev) => (prev + delta + slides.length) % slides.length);

  if (!lead) return null;

  return (
    <div className="min-h-screen bg-[#faf9f9] text-[#101522]">
      <main className="mx-auto w-full max-w-[1720px] px-4 pt-3 pb-10 sm:px-6 xl:px-8">
        {/* SECTION EYEBROW HEADER (HOMEPAGE EDITORIAL STYLE) */}
        <div className="mb-3 flex flex-wrap items-end justify-between gap-3 border-b border-[#e2dfe4] pb-3">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#b9000a]">
              <span className="h-2 w-2 rounded-full bg-[#b9000a]" />
              {meta.kicker}
            </span>
            <h1 className="mt-1 font-serif text-2xl font-bold tracking-tight text-[#101522] sm:text-3xl">
              {meta.headline}
            </h1>
            <p className="mt-1 max-w-3xl text-sm text-[#3d4353]">{meta.subtitle}</p>
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold">
            <Link
              to="/technology"
              className="rounded-full border border-[#d6d2da] bg-white px-3.5 py-1.5 text-[#101522] hover:border-[#101522]"
            >
              Technology Hub
            </Link>
            <Link
              to="/cybersecurity"
              className="rounded-full border border-[#d6d2da] bg-white px-3.5 py-1.5 text-[#101522] hover:border-[#101522]"
            >
              Cybersecurity
            </Link>
          </div>
        </div>

        {/* 1. HERO + TOP STORIES + GO PREMIUM (MATCHING HOMEPAGE) */}
        <div className="mt-3 grid items-start gap-5 lg:grid-cols-[minmax(0,2.68fr)_minmax(300px,1fr)] xl:gap-6">
          <div className="min-w-0">
            <section
              aria-label={`${meta.label} lead stories`}
              className="relative isolate flex min-h-[380px] flex-col justify-between overflow-hidden rounded-lg bg-[#101f30] px-5 py-5 text-white sm:min-h-[371px] sm:px-7 sm:py-6"
            >
              <img
                key={lead.id}
                src={lead.image}
                alt={lead.title}
                className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
              />
              <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(5,12,23,.90),rgba(5,12,23,.68)_52%,rgba(5,12,23,.18)_100%),linear-gradient(0deg,rgba(5,12,23,.78),transparent_35%)]" />

              <div>
                <span className="inline-flex rounded bg-[#a5181b] px-2.5 py-1 text-xs font-bold uppercase leading-tight text-white">
                  {lead.category}
                </span>
                <h2 className="mt-2.5 max-w-[88%] font-serif text-[clamp(1.6rem,3vw,2.75rem)] font-bold leading-[1.08] tracking-[-.02em] text-white">
                  {lead.title}
                </h2>
                <p className="mt-3 max-w-[580px] text-sm font-medium leading-snug text-gray-100 line-clamp-2 sm:text-base">
                  {lead.excerpt}
                </p>
                <button
                  type="button"
                  onClick={() => navigate(`/article/${lead.id}`)}
                  className="mt-4 inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#c9000b] px-5 text-sm font-bold text-white transition hover:bg-[#a80008]"
                >
                  Read Full Story
                  <ArrowRight size={17} />
                </button>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-gray-100 sm:text-sm">
                  <span className="flex items-center gap-1.5">
                    <Clock size={14} />
                    {lead.readTime}
                  </span>
                  <span className="hidden items-center gap-1.5 border-l border-white/60 pl-3 sm:flex">
                    <Globe size={14} />
                    {lead.region}
                  </span>
                  <span className="flex items-center gap-1.5 border-l border-white/60 pl-3">
                    <Eye size={14} />
                    {lead.views} views
                  </span>
                </div>

                <div className="flex items-center gap-1">
                  {slides.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      aria-label={`Show story ${idx + 1}`}
                      onClick={() => setSlide(idx)}
                      className={`mx-1 h-2.5 rounded-full transition-all cursor-pointer ${
                        idx === slide % slides.length
                          ? "w-6 bg-white"
                          : "w-2.5 bg-white/45 hover:bg-white/75"
                      }`}
                    />
                  ))}
                  <button
                    type="button"
                    aria-label="Previous story"
                    onClick={() => changeSlide(-1)}
                    className="ml-2 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/40 bg-black/30 text-white hover:bg-black/50"
                  >
                    <ChevronLeft size={17} />
                  </button>
                  <button
                    type="button"
                    aria-label="Next story"
                    onClick={() => changeSlide(1)}
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/40 bg-black/30 text-white hover:bg-black/50"
                  >
                    <ChevronRight size={17} />
                  </button>
                </div>
              </div>
            </section>

            {/* 2. LATEST HEADLINES STRIP (HOMEPAGE 4-CARD ROW) */}
            <section className="mt-6">
              <div className="mb-3 flex items-center justify-between gap-4 border-b border-[#e2dfe4] pb-2">
                <h2 className="flex items-center gap-2 font-serif text-xl font-bold text-[#101522] sm:text-2xl">
                  <span className="h-5 w-1 bg-[#b9000a]" />
                  Latest {meta.label} Headlines
                </h2>
                <Link
                  to="/technology"
                  className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#b9000a] hover:underline"
                >
                  All Technology <ArrowRight size={13} />
                </Link>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {latestStrip.map((item) => (
                  <Link
                    key={item.id}
                    to={`/article/${item.id}`}
                    className="group overflow-hidden rounded-lg border border-[#e2dfe4] bg-white shadow-sm transition hover:shadow-md"
                  >
                    <div className="aspect-[16/10] overflow-hidden bg-gray-100">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-3.5">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#b9000a]">
                        {item.category}
                      </span>
                      <h3 className="mt-1 line-clamp-2 font-serif text-base font-bold leading-snug text-[#101522] group-hover:underline">
                        {item.title}
                      </h3>
                      <span className="mt-2 flex items-center gap-1.5 text-xs text-[#3d4353]">
                        <Clock size={12} />
                        {item.readTime}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          </div>

          {/* RIGHT COLUMN: TOP STORIES + GO PREMIUM */}
          <aside className="flex flex-col gap-5">
            <div className="rounded-lg border border-[#e2dfe4] bg-white p-4 shadow-sm">
              <div className="mb-3 flex items-center justify-between border-b border-[#e2dfe4] pb-2">
                <h2 className="flex items-center gap-2 font-serif text-lg font-bold text-[#101522]">
                  <span className="h-4 w-1 bg-[#b9000a]" />
                  Top {meta.label} Stories
                </h2>
                <Link
                  to="/markets"
                  className="text-xs font-bold text-[#b9000a] hover:underline"
                >
                  Markets →
                </Link>
              </div>
              <div className="divide-y divide-[#efedf1]">
                {topStories.map((story) => (
                  <Link
                    key={story.id}
                    to={`/article/${story.id}`}
                    className="group flex items-start gap-3 py-3 first:pt-1 last:pb-1"
                  >
                    <img
                      src={story.image}
                      alt={story.title}
                      className="h-16 w-24 shrink-0 rounded object-cover"
                    />
                    <div className="min-w-0">
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-[#b9000a]">
                        {story.category}
                      </span>
                      <h3 className="mt-0.5 line-clamp-2 font-serif text-sm font-bold leading-snug text-[#101522] group-hover:underline">
                        {story.title}
                      </h3>
                      <span className="mt-1 block text-[11px] text-[#6b7280]">
                        {story.readTime} · {story.region}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <div className="rounded-lg border border-[#e2dfe4] bg-[#101522] p-5 text-white shadow-sm">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-amber-400">
                <Crown size={13} /> Go Premium
              </span>
              <h3 className="mt-2 font-serif text-xl font-bold leading-snug">
                Unlock In-Depth {meta.label} Briefings
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-gray-300">
                Full access to research reports, enterprise playbooks, and digital magazine editions.
              </p>
              <Link
                to="/premium"
                className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#c9000b] px-4 py-2 text-xs font-bold text-white hover:bg-[#a80008]"
              >
                Explore Plans <ArrowRight size={13} />
              </Link>
            </div>
          </aside>
        </div>

        <PrideTimesAd className="my-8" />

        {/* 3. TOPIC FILTER + FULL EDITORIAL GRID (HOMEPAGE BRIEFING STYLE) */}
        <section>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#e2dfe4] pb-3">
            <h2 className="flex items-center gap-2 font-serif text-2xl font-bold text-[#101522]">
              <span className="h-5 w-1 bg-[#b9000a]" />
              {meta.label} Deep Coverage
            </h2>
            <div className="flex flex-wrap gap-2">
              {meta.tabs.map((tab) => {
                const active = selectedTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setSelectedTab(tab)}
                    className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                      active
                        ? "bg-[#b9000a] text-white"
                        : "border border-[#d6d2da] bg-white text-[#101522] hover:border-[#101522]"
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredGrid.map((article) => (
              <article key={article.id}>
                <Link
                  to={`/article/${article.id}`}
                  className="group block h-full overflow-hidden rounded-lg border border-[#e2dfe4] bg-white shadow-sm"
                >
                  <div className="overflow-hidden">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="aspect-[1.9] w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4">
                    <p className="text-xs font-bold uppercase tracking-wide text-[#b9000a]">
                      {article.category} · {article.region}
                    </p>
                    <h3 className="mt-1 line-clamp-2 font-serif text-lg font-bold leading-snug text-[#101522] group-hover:underline sm:text-xl">
                      {article.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm text-[#3d4353]">
                      {article.excerpt}
                    </p>
                    <p className="mt-3 flex items-center gap-2 text-xs text-[#3d4353] sm:text-sm">
                      <Clock size={14} />
                      {article.readTime}
                    </p>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
