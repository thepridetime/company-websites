import { useEffect, useState, type ReactNode } from "react";
import { Link, useNavigate } from "react-router";
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Eye,
  Globe,
  Zap,
} from "lucide-react";
import { editions } from "../../data/magazine";
import { dec2026EditionArticles } from "../../data/dec2026EditionData";
import { nov2026EditionArticles } from "../../data/nov2026EditionData";
import type { SpecialArticle } from "../../data/specialArticleData";

import skylineImg from "../../../imports/pt-global-markets.png";
import exchangeImg from "../../../imports/business-nyse-trading.jpg";
import flagsImg from "../../../imports/eu-parliament-flags.jpg";
import brainImg from "../../../imports/innovation-hero-ai.jpg";
import bullImg from "../../../imports/markets-refinery-chart.jpg";
import robotImg from "../../../imports/humanoid-robot-factory.jpg";
import resortImg from "../../../imports/taj-mahal-india.jpg";
import doctorImg from "../../../imports/health-tech-discovery.jpg";
import earthImg from "../../../imports/climate-tech-hydrogen.jpg";
import portImg from "../../../imports/global-trade-port.jpg";
import founderImg from "../../../imports/ai-startups-hero.jpg";
import nairobiImg from "../../../imports/Smartc2.png";
import railImg from "../../../imports/asean-supply-chain.jpg";
import leaderImg from "../../../imports/Ceospot.png";
import solarImg from "../../../imports/clean-energy-refinery.jpg";
import designImg from "../../../imports/europe-industry-clean.jpg";
import museumImg from "../../../imports/italy-parliament.jpg";
import singaporeImg from "../../../imports/hsbc-bank-building.jpg";
import premiumImg from "../../../imports/Magimage.png";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

export function PrideTimesAd({
  className = "my-8",
  slot = "6033028012",
}: {
  className?: string;
  slot?: string;
} = {}) {
  useEffect(() => {
    try {
      window.adsbygoogle = window.adsbygoogle || [];
      window.adsbygoogle.push({});
    } catch (error) {
      console.error("AdSense Error:", error);
    }
  }, []);

  return (
    <section
      aria-label="Advertisement"
      className={`${className || "my-8"} overflow-hidden border-y border-gray-200 bg-white py-4`}
    >
      <div className="mb-2 text-center text-[8px] font-medium uppercase tracking-[0.2em] text-gray-400">
        Advertisement
      </div>
      <div className="mx-auto w-full max-w-5xl overflow-hidden">
        <ins
          className="adsbygoogle"
          style={{ display: "block" }}
          data-ad-client="ca-pub-7331161803466328"
          data-ad-slot={slot}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      </div>
    </section>
  );
}

const SECTION_ROUTES: Record<string, string> = {
  "Global Business": "/business-news",
  Business: "/business-news",
  Markets: "/markets",
  Technology: "/technology",
  World: "/international-news",
  "World and Geopolitics": "/international-news",
  "International Business": "/international-news",
  "Startup Success": "/startup-success",
  "CEO Spotlight": "/ceospotlight",
  "Leadership & Governance": "/ceospotlight",
  Innovation: "/innovation",
  Lifestyle: "/consumer-retail",
  Health: "/healthcare",
  Healthcare: "/healthcare",
  Energy: "/energy",
  Environment: "/energy",
  Magazine: "/magazine",
};

function routeForCategory(category: string): string {
  return SECTION_ROUTES[category] || "/breaking-news";
}

const EDITORIAL_IMAGES: Record<string, string> = {
  skyline: skylineImg,
  exchange: exchangeImg,
  flags: flagsImg,
  brain: brainImg,
  bull: bullImg,
  robot: robotImg,
  resort: resortImg,
  doctor: doctorImg,
  earth: earthImg,
  port: portImg,
  founder: founderImg,
  nairobi: nairobiImg,
  rail: railImg,
  leader: leaderImg,
  solar: solarImg,
  design: designImg,
  museum: museumImg,
  singapore: singaporeImg,
  premium: premiumImg,
};

type HomeStory = {
  id: string;
  image: string;
  fallbackKey: string;
  category: string;
  region: string;
  title: string;
  summary: string;
  readTime: string;
  views: string;
  path: string;
};

const FALLBACK_KEYS = [
  "skyline",
  "exchange",
  "brain",
  "solar",
  "flags",
  "doctor",
  "leader",
  "bull",
  "robot",
  "port",
  "founder",
  "earth",
  "rail",
  "nairobi",
  "singapore",
  "design",
  "museum",
  "resort",
];

function regionForArticle(a: SpecialArticle): string {
  const txt = `${a.title} ${a.dek} ${a.section}`.toLowerCase();
  if (txt.includes("india") || txt.includes("asian") || txt.includes("china")) return "Asia";
  if (txt.includes("europe") || txt.includes("eu ") || txt.includes("uk") || txt.includes("london")) return "Europe";
  if (txt.includes("africa") || txt.includes("kenya") || txt.includes("nairobi")) return "Africa";
  if (txt.includes("us ") || txt.includes("u.s.") || txt.includes("fed ") || txt.includes("white house")) return "Americas";
  return "Global";
}

const VIEW_COUNTS = ["248K", "194K", "162K", "138K", "112K", "98K", "84K", "76K", "65K", "54K", "48K", "42K"];

const allLatestPool: HomeStory[] = [
  ...dec2026EditionArticles,
  ...nov2026EditionArticles,
].map((a, idx) => ({
  id: a.id,
  image: a.image,
  fallbackKey: FALLBACK_KEYS[idx % FALLBACK_KEYS.length],
  category: a.category,
  region: regionForArticle(a),
  title: a.title,
  summary: a.dek,
  readTime: a.readTime || "4 min read",
  views: VIEW_COUNTS[idx % VIEW_COUNTS.length],
  path: `/article/${a.id}`,
}));

const regions = ["All", "Americas", "Asia", "Europe", "Africa"];
const quickLinks = ["Business", "Markets", "Technology", "World", "Healthcare", "Energy", "CEO Spotlight"];

function Photo({
  src,
  fallbackKey = "skyline",
  className = "",
  priority = false,
}: {
  src?: string;
  fallbackKey?: string;
  className?: string;
  priority?: boolean;
}) {
  const [useFallback, setUseFallback] = useState(false);
  const resolved = !useFallback && src ? src : EDITORIAL_IMAGES[fallbackKey] || skylineImg;
  return (
    <img
      src={resolved}
      alt=""
      className={`${className} object-cover`}
      fetchPriority={priority ? "high" : undefined}
      onError={() => {
        if (!useFallback) setUseFallback(true);
      }}
    />
  );
}

function SectionHeading({
  children,
  action,
  to,
}: {
  children: ReactNode;
  action: string;
  to: string;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-3">
      <h2 className="flex items-center gap-3 font-serif text-[clamp(1.45rem,2.1vw,2rem)] font-bold leading-tight tracking-[-.035em] text-[#101522] before:h-6 before:w-1 before:shrink-0 before:bg-[#e4000b]">
        {children}
      </h2>
      <Link
        to={to}
        className="inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-[#101522] hover:underline"
      >
        {action}
        <span className="text-[#c9000b]">
          <ArrowRight size={17} />
        </span>
      </Link>
    </div>
  );
}

function StoryGrid({ stories }: { stories: HomeStory[] }) {
  return (
    <div className="grid gap-x-5 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
      {stories.map((article) => (
        <article key={article.id} className="min-w-0">
          <Link
            to={article.path}
            className="group block h-full overflow-hidden rounded-lg border border-[#e2dfe4] bg-white shadow-sm"
          >
            <div className="overflow-hidden">
              <Photo
                src={article.image}
                fallbackKey={article.fallbackKey}
                className="aspect-[1.9] w-full transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="p-4">
              <p className="text-xs font-bold uppercase tracking-wide text-[#b9000a]">
                {article.category} · {article.region}
              </p>
              <h3 className="mt-1 font-serif text-lg sm:text-xl font-bold leading-snug text-[#101522] group-hover:underline line-clamp-2">
                {article.title}
              </h3>
              <p className="mt-2 text-sm text-[#3d4353] line-clamp-2">{article.summary}</p>
              <p className="mt-3 flex items-center gap-2 text-xs sm:text-sm text-[#3d4353]">
                <Clock size={14} />
                {article.readTime}
              </p>
            </div>
          </Link>
        </article>
      ))}
    </div>
  );
}

function IssueCards() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {editions.map((issue) => (
        <Link
          key={issue.path}
          to="/magazine"
          className="group relative isolate flex min-h-68 flex-col items-start justify-end overflow-hidden rounded-lg bg-[#132030] p-6 text-white"
        >
          <Photo
            fallbackKey={issue.image}
            className="absolute inset-0 -z-20 h-full w-full transition-transform duration-300 group-hover:scale-105"
          />
          <span className="absolute inset-0 -z-10 bg-gradient-to-t from-[#07111e] via-[#07111ed9] to-transparent" />
          <span className="rounded bg-[#b9000a] px-2 py-1 text-sm font-bold">{issue.label}</span>
          <strong className="mt-2 font-serif text-3xl sm:text-4xl tracking-tight text-white">
            {issue.issue}
          </strong>
          <span className="mt-1 max-w-md text-gray-100">{issue.description}</span>
          <span className="mt-4 flex items-center gap-2 font-bold text-white group-hover:underline">
            Read {issue.title}
            <ArrowRight size={17} />
          </span>
        </Link>
      ))}
    </div>
  );
}

export function HomePage() {
  const navigate = useNavigate();
  const [slide, setSlide] = useState(0);
  const [selectedRegion, setSelectedRegion] = useState("All");

  const slides = allLatestPool.slice(0, 4);
  const lead = slides[slide];
  const top = allLatestPool.slice(1, 4);
  const featuredStrip = allLatestPool.slice(4, 9);
  const briefingPool = allLatestPool.slice(9, 15);
  const beyondBusiness = allLatestPool.slice(15, 18);

  const changeSlide = (delta: number) =>
    setSlide((previous) => (previous + delta + slides.length) % slides.length);

  const filteredBriefing =
    selectedRegion === "All"
      ? briefingPool
      : allLatestPool.filter((item) => item.region === selectedRegion).slice(0, 6);

  return (
    <div className="min-h-screen bg-[#faf9f9] text-[#101522]">
      <main className="mx-auto w-full max-w-[1720px] px-4 sm:px-6 xl:px-8 pt-3 pb-8">
        {/* 1. HERO + TOP STORIES + GO PREMIUM */}
        <div className="mt-2 grid items-start gap-5 lg:grid-cols-[minmax(0,2.68fr)_minmax(300px,1fr)] xl:gap-6">
          <div className="min-w-0">
            <section
              aria-label="Lead stories"
              className="relative isolate flex min-h-[405px] flex-col justify-between overflow-hidden rounded-lg bg-[#101f30] px-5 py-5 text-white sm:min-h-[371px] sm:px-7 sm:py-6 xl:min-h-[377px]"
            >
              <Photo
                key={lead.id}
                src={lead.image}
                fallbackKey={lead.fallbackKey}
                priority
                className="absolute inset-0 -z-20 h-full w-full object-[62%_center]"
              />
              <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(5,12,23,.88),rgba(5,12,23,.65)_50%,rgba(5,12,23,.12)_100%),linear-gradient(0deg,rgba(5,12,23,.78),transparent_35%)]" />
              <div aria-live="polite">
                <span className="inline-flex rounded bg-[#a5181b] px-2.5 py-1 text-xs sm:text-sm font-bold uppercase leading-tight text-white">
                  {lead.category}
                </span>
                <h1 className="mt-2.5 max-w-[85%] font-serif text-[clamp(1.75rem,3.3vw,3.1rem)] leading-[1.06] font-bold tracking-[-.03em] text-white">
                  {lead.title}
                </h1>
                <p className="mt-3 max-w-[560px] text-sm sm:text-lg leading-snug font-medium text-gray-100 line-clamp-2">
                  {lead.summary}
                </p>
                <button
                  type="button"
                  onClick={() => navigate(lead.path)}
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
                    {lead.region}
                  </span>
                  <span className="flex items-center gap-1.5 border-l border-white/60 pl-3">
                    <Eye size={16} />
                    {lead.views} views
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="mr-1 flex items-center">
                    {slides.map((article, index) => (
                      <button
                        key={article.id}
                        type="button"
                        aria-label={`Show lead story ${index + 1}: ${article.title}`}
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
                    aria-label="Previous lead story"
                    onClick={() => changeSlide(-1)}
                    className="grid size-11 place-items-center rounded-full border border-white/80 bg-black/20 hover:bg-white/20 cursor-pointer"
                  >
                    <ChevronLeft size={19} />
                  </button>
                  <button
                    type="button"
                    aria-label="Next lead story"
                    onClick={() => changeSlide(1)}
                    className="grid size-11 place-items-center rounded-full border border-white/80 bg-black/20 hover:bg-white/20 cursor-pointer"
                  >
                    <ChevronRight size={19} />
                  </button>
                </div>
              </div>
            </section>

            {/* 5-Card Featured Latest News Strip */}
            <section className="mt-3" aria-label="Featured latest news">
              <SectionHeading action="View All News" to="/breaking-news">
                Latest Headlines
              </SectionHeading>
              <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-5">
                {featuredStrip.map((article) => (
                  <Link
                    key={article.id}
                    to={article.path}
                    className="group relative isolate flex min-h-[181px] flex-col justify-end overflow-hidden rounded-lg bg-[#16191d] px-3 py-2.5 text-left text-white"
                  >
                    <Photo
                      src={article.image}
                      fallbackKey={article.fallbackKey}
                      className="absolute inset-0 -z-20 h-full w-full transition-transform duration-300 group-hover:scale-105"
                    />
                    <span className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/70 via-40% to-transparent to-85%" />
                    <span className="self-start rounded-sm bg-[#b9000a] px-1.5 py-0.5 text-[10px] font-bold uppercase text-white">
                      {article.category}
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

          {/* Right Aside: Top Stories + Go Premium */}
          <aside className="grid min-w-0 gap-3 sm:grid-cols-2 lg:grid-cols-1">
            <section
              className="rounded-lg border border-[#dedde2] bg-white px-3.5 pt-1.5 pb-1 shadow-[0_2px_5px_#17152215]"
              aria-label="Top stories"
            >
              <SectionHeading action="Explore More" to="/breaking-news">
                Top Stories
              </SectionHeading>
              <div className="divide-y divide-[#e7e5ea]">
                {top.map((article) => (
                  <Link
                    key={article.id}
                    to={article.path}
                    className="group grid min-h-[105px] w-full grid-cols-[34%_1fr] items-center gap-3 py-2 text-left"
                  >
                    <Photo
                      src={article.image}
                      fallbackKey={article.fallbackKey}
                      className="aspect-[1.52] w-full rounded-md"
                    />
                    <span className="min-w-0">
                      <span className="block text-[11px] leading-tight font-bold text-[#b9000a] uppercase truncate">
                        {article.category}
                      </span>
                      <span className="mt-1 block font-serif text-[0.98rem] leading-[1.15] font-bold tracking-[-.015em] text-[#101522] group-hover:underline line-clamp-2">
                        {article.title}
                      </span>
                      <span className="mt-1.5 block text-xs leading-tight text-[#3d4353]">
                        {article.readTime} <span aria-hidden="true"> • </span> {article.views} views
                      </span>
                    </span>
                  </Link>
                ))}
              </div>
            </section>

            <section
              className="relative isolate flex min-h-[235px] flex-col items-start justify-center overflow-hidden rounded-lg bg-[#eeeaed] px-5 py-4"
              aria-label="Pride Times Premium"
            >
              <Photo
                fallbackKey="premium"
                className="absolute inset-0 -z-20 h-full w-full object-right"
              />
              <span className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#f3eff2_0%,#f3eff2_48%,rgba(243,239,242,0.88)_68%,rgba(243,239,242,0.28)_100%)]" />
              <h2 className="font-serif text-[clamp(1.85rem,2.8vw,2.75rem)] leading-tight font-bold tracking-[-.04em] text-[#101522]">
                Go <span className="text-[#c9000b]">Premium</span>
              </h2>
              <p className="mt-1 max-w-52 text-sm sm:text-base leading-tight font-semibold text-[#101522]">
                Unlock exclusive content, in-depth reports &amp; more!
              </p>
              <ul className="mt-2 space-y-0.5 text-sm font-medium text-[#101522]">
                {["Ad-free experience", "Premium newsletters", "Exclusive insights"].map((benefit) => (
                  <li key={benefit} className="flex items-center gap-1.5">
                    <span className="rounded-full bg-[#c9000b] p-0.5 text-white">
                      <Check size={11} />
                    </span>
                    {benefit}
                  </li>
                ))}
              </ul>
              <Link
                to="/premium"
                className="mt-3 inline-flex min-h-10 items-center justify-center gap-2 rounded-full bg-[#c9000b] px-4 text-sm font-bold text-white hover:bg-[#a80008] transition"
              >
                Subscribe Now
                <ArrowRight size={16} />
              </Link>
            </section>
          </aside>
        </div>

        {/* 2. THE GLOBAL BRIEFING (Real Latest News) */}
        <section className="mt-8 border-t border-[#efb9bd] pt-3">
          <SectionHeading action="All stories" to="/breaking-news">
            The Global Briefing
          </SectionHeading>
          <p className="mb-4 text-[#3d4353]">
            Latest verified reporting across global markets, AI infrastructure, energy, healthcare and geopolitics.
          </p>
          <div className="mb-5 flex flex-wrap gap-2" aria-label="Regional desks">
            {regions.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setSelectedRegion(item)}
                className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm font-bold transition cursor-pointer ${
                  selectedRegion === item
                    ? "border-[#c9000b] bg-[#c9000b] text-white"
                    : "border-[#d9d5dc] bg-white text-[#101522] hover:border-[#b9000a]"
                }`}
              >
                <Globe size={15} />
                {item}
              </button>
            ))}
          </div>
          <StoryGrid stories={filteredBriefing.length > 0 ? filteredBriefing : briefingPool} />
        </section>

        {/* 3. THE MAGAZINE */}
        <section className="mt-9 border-t border-[#efb9bd] pt-3">
          <SectionHeading action="All issues" to="/magazine">
            The Magazine
          </SectionHeading>
          <p className="mb-4 text-[#3d4353]">
            Read the cover stories and features in our Global and Asia issues.
          </p>
          <IssueCards />
        </section>

        {/* 4. MORE LATEST COVERAGE */}
        <section className="mt-9 border-t border-[#efb9bd] pt-3">
          <SectionHeading action="All news" to="/breaking-news">
            More Global Coverage
          </SectionHeading>
          <div className="mt-4">
            <StoryGrid stories={beyondBusiness} />
          </div>
        </section>

        {/* 5. QUICK LINKS STRIP */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-x-6 border-t border-[#efb9bd] pt-2 text-sm">
          <div className="flex flex-wrap items-center gap-x-4">
            <span className="flex min-h-11 items-center gap-2 font-bold text-[#b9000a]">
              <Zap size={16} />
              Quick Links:
            </span>
            {quickLinks.map((item) => (
              <Link
                key={item}
                to={routeForCategory(item)}
                className="relative min-h-11 inline-flex items-center pl-3 before:absolute before:top-[15px] before:left-0 before:h-3.5 before:border-l before:border-[#dbd8df] hover:underline"
              >
                {item}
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

export default HomePage;
