import { Fragment, useEffect, useLayoutEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { Link, Navigate, useParams } from "react-router";
import { useAuth } from "../../context/AuthContext";
import { PrideTimesAd as SharedPrideTimesAd } from "../AdSenseSlots";
import { ArrowLeft, ArrowRight, Check, Clock, Link2, MapPin, Quote, Share2, TrendingDown, TrendingUp } from "lucide-react";
import { getQuotes } from "../../../services/marketApi";
import { SaveArticleButton } from "./SaveArticleButton";
import { ReadTracker } from "./ReadTracker";
import {
  TimeAgo,
  estimateReadTime,
  formatTimestamp,
  isIsoTimestamp,
} from "../../utils/timeAgo";

import {
  getHomepageArticleBySlug,
  homepageArticles,
  articlePath,
  toHomepageArticle,
  type HomepageArticle as HomepageArticleType,
} from "../../data/homepageArticleData";

import {
  getDigestArticleBySlug,
  digestArticles,
  articleSlug,
} from "../../data/digestArticleData";

import {
  getBusinessArticleById,
  getRelatedBusinessArticles,
  type BusinessArticle,
} from "../../data/businessNewsData";

import {
  getTechnologyArticleById,
  getRelatedTechnologyArticles,
  type TechnologyArticle,
  technologyArticlePath,
} from "../../data/technologyNewsData";
import {
  getTechVerticalArticleById,
  TECH_VERTICAL_META,
} from "../../data/techVerticalsData";

import {
  getSpecialArticleById,
  specialArticlePath,
  specialArticles,
  type SpecialArticle,
} from "../../data/specialArticleData";

/* Mergers & Acquisitions article lookup */
import {
  getMAArticleBySlug,
} from "../../data/mergersAcquisitionsData";

type EditorialArticle = BusinessArticle | TechnologyArticle;

type AdSenseWindow = Window & {
  adsbygoogle?: unknown[];
};

type BlogSection = {
  heading: string;
  body: string;
};

/* Shared keyboard-focus style. */
const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2";

/* Page container shared by the back bar, header, article and related posts. */
const pageClass = "mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8";

/* =========================================================
   ADSENSE (unchanged logic)
========================================================= */

function AdSenseUnit({
  slot,
  inArticle = false,
  side = false,
  multiplex = false,
}: {
  slot:
  | "5373718974"
  | "8042854193"
  | "6033028012"
  | "5608262547"
  | "6810700989"
  | "7074798249";
  inArticle?: boolean;
  /** Side ad box: 250px tall on mobile/tablet, fills the column height on desktop. */
  side?: boolean;
  multiplex?: boolean;
}) {
  const { user, isLoading } = useAuth();
  const showAds = !isLoading && user?.tier !== "premium";
  if (!showAds) return null;
  if (side) {
    return (
      <div className="flex h-full min-h-0 w-full flex-col overflow-hidden border border-gray-300 bg-white p-2">
        <SharedPrideTimesAd
          variant={slot === "6810700989" ? "fourth" : "second"}
          slotOverride={slot}
          className="!my-0"
        />
      </div>
    );
  }

  return (
    <div className="clear-both my-5 w-full overflow-hidden">
      <SharedPrideTimesAd
        variant={multiplex ? "multiplex" : inArticle ? "in-article" : "first"}
        slotOverride={multiplex ? "7074798249" : inArticle ? "8042854193" : slot}
      />
    </div>
  );
}

/* =========================================================
   SECTION HELPERS
========================================================= */

function getSectionPath(section: string) {
  switch (section) {
    case "Innovation":
      return "/innovation";

    case "Cybersecurity":
      return "/cybersecurity";

    case "Healthcare":
      return "/healthcare";

    case "Manufacturing":
      return "/manufacturing";

    case "Business":
      return "/business-news";

    case "International Business":
    case "International News":
      return "/international-news";

    case "Energy":
      return "/energy";

    case "Markets":
      return "/markets";

    case "Startup Success":
      return "/startup-success";

    case "Technology":
      return "/technology";

    case "Leadership and Governance":
      return "/leadership-governance";

    case "Sustainability and ESG":
      return "/sustainability-esg";

    case "Smart Cities":
      return "/smart-cities";

    case "Supply Chain":
      return "/supply-chain";

    case "Consumer and Retail":
      return "/consumer-retail";

    case "Leadership & Governance":
      return "/leadership-governance";

    case "Sustainability & ESG":
      return "/sustainability-esg";

    default:
      return "/ceospotlight";
  }
}

function getSectionName(section: string) {
  switch (section) {
    case "Innovation":
      return "Innovation";

    case "Cybersecurity":
      return "Cybersecurity";

    case "Healthcare":
      return "Healthcare";

    case "Manufacturing":
      return "Manufacturing";

    case "Business":
      return "Business";

    case "International Business":
      return "International Business";

    case "Startup Success":
      return "Startup Success";

    case "Technology":
      return "Technology";

    case "Energy":
      return "Energy";

    case "Leadership and Governance":
    case "Leadership & Governance":
      return "Leadership and Governance";

    case "Sustainability and ESG":
    case "Sustainability & ESG":
      return "Sustainability and ESG";

    case "Consumer and Retail":
      return "Consumer and Retail";

    case "Markets":
      return "Markets";

    case "Smart Cities":
      return "Smart Cities";

    case "Supply Chain":
      return "Supply Chain";

    default:
      return "CEO Spotlight";
  }
}

/* =========================================================
   BLOG HEADLINE FORMATTING
========================================================= */

function formatBlogTitle(title: string, category: string) {
  const cleanTitle = title.replace(/[.!?]+$/, "").trim();

  const actionMatch = cleanTitle.match(
    /^(.+?)\s+(?:announces|launches|unveils|introduces|raises|secures|expands|posts|surpasses|overtakes|acquires|draws|clears|sells|reports|reaches|hits)\s+(.+)$/i
  );

  if (actionMatch) {
    const company = actionMatch[1].trim();

    const development = actionMatch[2]
      .split(/\s+[—–-]\s+/)[0]
      .trim();

    const context =
      category && category.toLowerCase() !== "general"
        ? category.toLowerCase()
        : "the wider market";

    const possessive = /s$/i.test(company)
      ? `${company}'`
      : `${company}'s`;

    return `What ${possessive} ${development} means for ${context}`;
  }

  if (
    /^(how|why|what|understanding|inside|a guide|the case for)\b/i.test(
      cleanTitle
    )
  ) {
    return cleanTitle;
  }

  return `A closer look at ${cleanTitle}`;
}

/* =========================================================
   BLOG SECTION HEADINGS
========================================================= */

function formatSectionHeading(heading: string, category: string) {
  const normalized = heading.trim().toLowerCase();

  if (normalized === "the development") {
    return "The development in context";
  }

  if (normalized === "why it matters") {
    return `Why this matters for ${category.toLowerCase()}`;
  }

  if (normalized === "the wider context") {
    return "The broader business context";
  }

  if (normalized === "what to watch next") {
    return "What to watch from here";
  }

  if (normalized === "what comes next") {
    return "The next signals to watch";
  }

  if (normalized === "the operating impact") {
    return "How this could affect day-to-day operations";
  }

  if (normalized === "the market question") {
    return "The commercial question";
  }

  if (normalized === "the breakthrough in context") {
    return "The idea behind the development";
  }

  return heading;
}

/* =========================================================
   RELATED ARTICLE HELPERS
========================================================= */

function specialArticlesForSection(
  section: string,
  currentId: string
) {
  return specialArticles
    .filter(
      (article) =>
        article.section === section && article.id !== currentId
    )
    .slice(0, 8);
}

function relatedHomepageArticles(
  article: HomepageArticleType,
  limit = 8
) {
  const sameCategory = homepageArticles.filter(
    (item) =>
      item.slug !== article.slug &&
      item.category === article.category
  );

  if (sameCategory.length >= limit) {
    return sameCategory.slice(0, limit);
  }

  const fallback = homepageArticles.filter(
    (item) =>
      item.slug !== article.slug &&
      !sameCategory.includes(item)
  );

  return [...sameCategory, ...fallback].slice(0, limit);
}

/* =========================================================
   BLOG META (one line: byline • date • read time)
========================================================= */

/* "By A and B" in one compact, uppercase line with a short accent rule. */
function Byline({ author }: { author: string }) {
  const names = author
    .split(/\s*(?:,|&|\band\b)\s*/i)
    .map((name) => name.trim())
    .filter(Boolean);

  return (
    <span className="inline-flex flex-wrap items-center justify-center gap-x-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-slate-900 sm:text-[10px] md:text-[11px]">
      <span aria-hidden className="h-px w-2 bg-slate-900" />
      <span className="text-slate-400">By</span>
      {names.map((name, index) => (
        <span key={`${name}-${index}`}>
          {index > 0 && (index === names.length - 1 ? " and " : ", ")}
          {name}
        </span>
      ))}
    </span>
  );
}

/* Real timestamps show the exact upload time in the reader's time zone.
   Date-only or relative labels are shown as the data provides them, since
   no true upload time exists for them. */
function MetaTime({ value }: { value: string }) {
  if (isIsoTimestamp(value)) {
    return <time dateTime={value}>{formatTimestamp(value)}</time>;
  }

  return <TimeAgo iso={value} />;
}

function MetaDot() {
  return <span aria-hidden className="text-slate-300">•</span>;
}

/* Aa button: toggles larger article text by adding a class to the article wrapper. */
function toggleArticleTextSize(event: { currentTarget: HTMLElement }) {
  const article = event.currentTarget.closest(".pt-magazine");
  if (!article) return;
  article.classList.toggle("pt-text-large");
}

/* Share icon button: native share sheet if available, otherwise copy the link. */
async function shareArticleLink() {
  const url = window.location.href;
  const title = document.title;

  if (navigator.share) {
    try {
      await navigator.share({ title, url });
      return;
    } catch (error) {
      if ((error as Error).name === "AbortError") return;
    }
  }

  try {
    await navigator.clipboard.writeText(url);
    window.alert("Link copied to clipboard.");
  } catch {
    window.prompt("Copy this link:", url);
  }
}

function BlogMeta({
  save,
  author,
  date,
  updatedAt,
  readTime,
  location,
}: {
  /** Shown first, on the same line as the byline, date and read time. */
  location?: string;
  /** Enables the Save button for this article. */
  save?: { title: string; category: string };
  author: string;
  date: string;
  /** ISO timestamp of the last edit, e.g. "2026-10-08T08:14:00Z". */
  updatedAt?: string;
  readTime?: string;
}) {
  return (
    /* OLD (commented): className="mt-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-y border-slate-200 py-2 text-left ..." */
    /* NEW: grey (gray-300) thin lines */
    <div className="mt-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-y border-gray-300 py-2 text-left text-[9px] text-slate-500 sm:text-[10px] md:text-[11px]">
      <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1.5">
        {location && (
          <>
            <span className="inline-flex items-center gap-0.5 text-[8px] font-bold uppercase tracking-[0.1em] text-slate-500 sm:text-[9px] md:text-[10px]">
              {/* OLD (commented): <MapPin size={10} className="shrink-0 text-red-600" /> */}
              {/* NEW: grey icon */}
              <MapPin size={10} className="shrink-0 text-gray-500" />
              {location}
            </span>

            <MetaDot />
          </>
        )}

        <span>
          <MetaTime value={date} />
        </span>

        {updatedAt && updatedAt !== date && (
          <>
            <MetaDot />
            <span className="italic">
              Updated <MetaTime value={updatedAt} />
            </span>
          </>
        )}
      </div>

      <div className="flex shrink-0 items-center gap-1 text-slate-500">
        {save ? (
          <>
            <SaveArticleButton title={save.title} category={save.category} />
            <ReadTracker title={save.title} category={save.category} />
          </>
        ) : null}
        <button
          type="button"
          aria-label="Adjust text size"
          onClick={toggleArticleTextSize}
          className={`inline-flex h-7 w-7 items-center justify-center text-[11px] font-semibold transition-colors duration-200 hover:bg-gray-100 hover:text-gray-950 ${focusRing}`}
        >
          Aa
        </button>
        <button
          type="button"
          aria-label="Share article"
          onClick={shareArticleLink}
          className={`inline-flex h-7 w-7 items-center justify-center transition-colors duration-200 hover:bg-gray-100 hover:text-gray-950 ${focusRing}`}
        >
          <Share2 size={13} />
        </button>
      </div>
    </div>
  );
}

/* =========================================================
   FIT SIDEBAR TO ARTICLE HEIGHT (unchanged logic)
   On desktop the sidebar must never be taller than the article,
   otherwise the grid grows and leaves a blank gap above the bottom ad.
   The sidebar is clipped to the article column's height and any
   related item that does not fully fit is hidden.
========================================================= */

function useFitSidebar(
  columnRef: RefObject<HTMLElement | null>,
  asideRef: RefObject<HTMLElement | null>
) {
  useLayoutEffect(() => {
    const column = columnRef.current;
    const aside = asideRef.current;
    if (!column || !aside) return;

    const desktop = window.matchMedia("(min-width: 1024px)");

    const fit = () => {
      const items: HTMLElement[] = Array.from(
        aside.querySelectorAll<HTMLElement>("section[aria-label='Related articles'] > ul > li")
      );
      items.forEach((li) => (li.style.display = ""));

      if (!desktop.matches || items.length === 0) return;

      const limit = aside.getBoundingClientRect().height;
      const top = aside.getBoundingClientRect().top;

      let hide = false;
      items.forEach((li, index) => {
        if (hide) {
          li.style.display = "none";
          return;
        }
        const bottom = li.getBoundingClientRect().bottom - top;
        if (bottom > limit && index > 0) {
          hide = true;
          li.style.display = "none";
        }
      });
    };

    fit();

    const observer = new ResizeObserver(fit);
    observer.observe(column);
    window.addEventListener("resize", fit);
    /* images inside the sidebar change item heights when they load */
    aside.addEventListener("load", fit, true);
    desktop.addEventListener("change", fit);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", fit);
      aside.removeEventListener("load", fit, true);
      desktop.removeEventListener("change", fit);
    };
  }, [columnRef, asideRef]);
}

/* =========================================================
   SHARED ARTICLE SHELL
   One layout for every article template.
   Bloomberg-style, minimal:
   - NO heading (hero) image.
   - Sans-serif headline, grey kicker, thin grey lines,
     square corners.
   - One spacing scale everywhere:
       --g-sm 12px  (inside the header)
       --g-md 20px  (between blocks)
       --g-lg 32px  (between big areas)
   - Desktop (lg+): article on the left, 320px sidebar on the right.
   - Tablet / mobile: single column; sidebar below the article.
========================================================= */

function ArticleShell({
  backTo,
  backLabel,
  topRight,
  crumbs,
  kicker,
  title,
  dek,
  extra,
  meta,
  children,
  sidebar,
  adSlots = defaultSideAdSlots,
  share,
  heroImage,
  related,
}: {
  backTo: string;
  backLabel: string;
  topRight?: ReactNode;
  /** Breadcrumb trail (Home › Section › Article). Replaces the back link when set. */
  crumbs?: { label: string; to?: string }[];
  kicker?: ReactNode;
  title: string;
  dek?: ReactNode;
  /** Optional line shown between the dek and the meta row. */
  extra?: ReactNode;
  meta: ReactNode;
  children: ReactNode;
  sidebar: ReactNode;
  /** Full-width Related News row (4 across) shown below the article. */
  related?: ReactNode;
  /** AdSense slots for the banner under the header and the banner above the footer. */
  adSlots?: SideAdSlots;
  /** Not shown any more: articles have no heading image. Kept so old call sites compile. */
  heroImage?: string;
  share: {
    title: string;
    description: string;
  };
}) {
  const columnRef = useRef<HTMLDivElement>(null);
  const asideRef = useRef<HTMLElement>(null);
  useFitSidebar(columnRef, asideRef);

  return (
    <article className="pt-magazine bg-white text-slate-900 antialiased">

      <style>{`
        /* OLD: font-family Arial; colour #202124; red kicker; serif headline and body */
        .pt-magazine { --g-sm:15px; --g-md:24px; --g-lg:32px; background:#fff !important; color:#111827 !important; font-family:Arial,Helvetica,sans-serif !important; }
        .pt-magazine * { box-sizing:border-box; }
        .pt-magazine .max-w-6xl { max-width:1240px !important; padding-left:clamp(16px,3vw,42px) !important; padding-right:clamp(16px,3vw,42px) !important; }
        /* OLD: border-color #e4e7eb */
        .pt-magazine > .border-b { background:#fff !important; border-color:#d1d5db !important; }
        .pt-magazine nav[aria-label="Breadcrumb"] { font-size:11px !important; font-weight:500 !important; gap:7px !important; color:#6b7280 !important; }
        .pt-magazine nav[aria-label="Breadcrumb"] a { color:#6b7280 !important; }
        .pt-magazine header { max-width:none !important; }

        /* Header: kicker (grey), headline (sans), dek, meta */
        /* OLD: color #d71920 (red), font-size 9px, letter-spacing .13em */
        .pt-magazine header > div:first-child { color:#6b7280 !important; font-size:10px !important; letter-spacing:.1em !important; line-height:1.5 !important; }
        .pt-magazine header > div:first-child + h1 { margin-top:8px !important; }
        /* OLD: Georgia serif, 30-47px, line-height 1.02, weight 700, letter-spacing -.045em */
        .pt-magazine header h1 { font-family:Arial,Helvetica,sans-serif !important; font-size:clamp(28px,3.2vw,40px) !important; line-height:1.1 !important; font-weight:800 !important; letter-spacing:-.02em !important; color:#0b0d10 !important; margin-left:0 !important; max-width:850px !important; }
        /* OLD: Georgia serif, margin-top 10px, line-height 1.42 */
        .pt-magazine header > p { margin-top:var(--g-sm) !important; color:#4b5563 !important; font-family:Arial,Helvetica,sans-serif !important; font-size:16px !important; line-height:1.45 !important; white-space:normal !important; overflow:visible !important; text-overflow:clip !important; }
        /* OLD: margin-top 12px, padding 8px 0, border #e4e7eb */
        .pt-magazine header .border-y { border-color:#d1d5db !important; margin-top:var(--g-sm) !important; padding:8px 0 !important; }
        /* OLD: round buttons with border */
        .pt-magazine header .border-y button { border:0 !important; border-radius:0 !important; width:27px !important; height:27px !important; }
        .pt-magazine .pt-article-col { min-width:0; }

        /* Reading column */
        /* OLD: Georgia serif 17px / 1.75, colour #2b2f35 */
        .pt-magazine .blog-prose { max-width:68ch !important; margin-left:0 !important; margin-right:0 !important; font-family:Arial,Helvetica,sans-serif !important; font-size:17px !important; line-height:1.7 !important; color:#1f2937 !important; }
        /* OLD: border-bottom 1px, padding 0 0 22px, margin 0 0 30px (divider line under every section) */
        .pt-magazine .blog-prose section { border-bottom:none !important; padding:0 !important; margin:0 0 var(--g-md) !important; }
        .pt-magazine .blog-prose section:last-child { margin-bottom:0 !important; }
        /* OLD: Georgia serif 23px, margin 0 0 12px */
        .pt-magazine .blog-prose h2 { font-family:Arial,Helvetica,sans-serif !important; font-size:20px !important; line-height:1.25 !important; font-weight:800 !important; letter-spacing:-.01em !important; color:#0b0d10 !important; margin:0 0 8px !important; }
        /* OLD: Georgia serif 17px / 1.75, margin 0 0 1.25em */
        .pt-magazine .blog-prose p { font-family:Arial,Helvetica,sans-serif !important; font-size:17px !important; line-height:1.7 !important; margin:0 0 var(--g-sm) !important; color:#1f2937 !important; text-align:left; }
        .pt-magazine .blog-prose section > p:last-child { margin-bottom:0 !important; }
        .pt-magazine .blog-prose > p:last-child { margin-bottom:0 !important; }
        .pt-magazine.pt-text-large .blog-prose p,
        .pt-magazine.pt-text-large .blog-prose li { font-size:20px !important; line-height:1.75 !important; }
        .pt-magazine.pt-text-large .blog-prose h2 { font-size:26px !important; }
        .pt-magazine.pt-text-large header h1 { font-size:clamp(32px,3.8vw,48px) !important; }
        /* Drop cap removed (cleaner, Bloomberg-style opening paragraph) */

        /* Sidebar */
        .pt-magazine aside .rounded-xl { border-radius:0 !important; box-shadow:none !important; border-color:#d1d5db !important; }
        .pt-magazine aside img { border-radius:0 !important; }
        .pt-magazine aside .adsbygoogle { border-radius:0 !important; }
        .pt-magazine aside section[aria-label="Related articles"] { margin:0 !important; }
        .pt-magazine aside section[aria-label="Related articles"] ul { margin:0 !important; }
        /* OLD: padding 14px 0 */
        .pt-magazine aside section[aria-label="Related articles"] ul li { padding:var(--g-sm) 0 !important; }
        .pt-magazine aside section[aria-label="Related articles"] ul li:first-child { padding-top:0 !important; }
        .pt-magazine aside section[aria-label="Related articles"] ul li:last-child { padding-bottom:0 !important; }
        /* OLD: Georgia serif 15px */
        .pt-magazine aside section[aria-label="Related articles"] ul h3 { font-family:Arial,Helvetica,sans-serif !important; font-size:15px !important; line-height:1.25 !important; letter-spacing:-.005em !important; }
        .pt-magazine aside section[aria-label="Related articles"] ul p { margin:0 !important; }

        /* OLD: background #f7f8f9 on the pull quote */
        .pt-magazine blockquote { border-radius:0 !important; background:transparent !important; }
        .pt-magazine .mt-6.border-t { margin-top:var(--g-md) !important; border-color:#d1d5db !important; }
        .pt-magazine .mt-6.border-t > p { font-size:9px !important; letter-spacing:.14em !important; }
        .pt-magazine .mt-5.grid > a { border-radius:0 !important; box-shadow:none !important; padding:16px !important; }
        /* Share row (was .mt-8, now .mt-5) */
        .pt-magazine .mt-5.flex.flex-wrap.items-center.justify-between { border-color:#d1d5db !important; border-radius:0 !important; }

        /* Sidebar (Markets, ad, related) sits BELOW the article on tablet and mobile,
           and beside it (sticky, 320px) on desktop. */
        .pt-magazine .pt-article-grid { display:block !important; }
        /* OLD: margin-top 40px, padding-top 24px, border #dfe3e7 */
        .pt-magazine aside { position:static !important; margin-top:var(--g-lg) !important; padding-top:var(--g-md) !important; border-top:1px solid #d1d5db !important; }
        .pt-magazine .pt-aside-inner { position:static !important; overflow:visible !important; }

        @media (min-width:1024px) {
          .pt-magazine main { max-width:none !important; }
          /* OLD: column-gap 48px */
          .pt-magazine .pt-article-grid { display:grid !important; grid-template-columns:minmax(0,1fr) 320px; column-gap:40px; align-items:start; }
          .pt-magazine aside { position:sticky !important; top:16px !important; margin-top:0 !important; padding-top:0 !important; border-top:none !important; }
        }

        @media (max-width:767px) {
          .pt-magazine header h1 { font-size:28px !important; line-height:1.1 !important; }
          .pt-magazine header > p { font-size:15px !important; }
          .pt-magazine .blog-prose p { font-size:16px !important; line-height:1.65 !important; }
        }
      `}</style>

      <div className="border-b border-gray-300 bg-white">
        <div
          className={`${pageClass} flex flex-wrap items-center justify-between gap-3 py-3`}
        >
          {crumbs ? (
            <nav
              aria-label="Breadcrumb"
              className="flex min-w-0 flex-wrap items-center gap-1.5 text-xs font-semibold text-slate-500"
            >
              {crumbs.map((crumb, index) => (
                <Fragment key={`${index}-${crumb.label}`}>
                  {index > 0 && (
                    <span aria-hidden="true" className="text-slate-300">
                      ›
                    </span>
                  )}
                  {crumb.to ? (
                    <Link
                      to={crumb.to}
                      className={`transition-colors duration-200 hover:text-gray-950 hover:underline ${focusRing}`}
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="min-w-0 truncate text-slate-700">
                      {crumb.label}
                    </span>
                  )}
                </Fragment>
              ))}
            </nav>
          ) : (
            <Link
              to={backTo}
              className={`group inline-flex items-center gap-2 text-xs font-semibold text-slate-500 transition-colors duration-200 hover:text-gray-950 ${focusRing}`}
            >
              <ArrowLeft
                size={14}
                className="transition-transform duration-200 group-hover:-translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
              />
              Back to {backLabel}
            </Link>
          )}

          {topRight}
        </div>
      </div>

      {/* OLD (commented): <div className={`${pageClass} pb-8 pt-4 sm:pt-5`}> */}
      {/* NEW: one consistent top and bottom gap */}
      <div className={`${pageClass} pb-6 pt-4`}>
        {/* No ad above the headline: the sidebar ad sits beside the article. */}

        {/* One column for header + body (same left edge), related news beside it */}
        {/* OLD (commented): <div className="pt-article-grid mt-2 lg:mt-4"> */}
        {/* NEW: */}
        <div className="pt-article-grid">
          <div ref={columnRef} className="pt-article-col">
            <header className="w-full text-left">
              {kicker && (
                <div className="flex flex-wrap items-center justify-start gap-2 text-[10px] font-bold uppercase tracking-[0.1em] text-gray-500">
                  {kicker}
                </div>
              )}

              {/* OLD (commented): font-serif ... leading-[1.15] tracking-[-0.02em] */}
              {/* NEW: sans-serif headline (see the <style> block above) */}
              <h1 className={`${kicker ? "mt-2" : "mt-0"} break-words text-xl font-bold leading-[1.15] tracking-tight text-gray-950 sm:text-2xl md:text-[28px]`}>
                {title}
              </h1>

              {/* Dek: wraps on mobile, one line on desktop (cut with "..." if too long). */}
              {dek && (
                <p className="mt-3 break-words text-base leading-7 text-slate-600 sm:truncate sm:whitespace-nowrap sm:text-lg">
                  {dek}
                </p>
              )}

              {extra}

              {meta}
            </header>

            {heroImage && (
              <figure className="mt-5 overflow-hidden rounded-[2px] border border-slate-200 bg-slate-100">
                <img
                  src={heroImage}
                  alt={share.title}
                  className="aspect-[16/9] max-h-[460px] w-full object-cover"
                />
              </figure>
            )}

            {/* OLD (commented): <main className="mt-8 w-full min-w-0"> */}
            {/* NEW: smaller gap */}
            <main className="mt-5 w-full min-w-0">
              {children}

              <ShareRow
                title={share.title}
                description={share.description}
              />
            </main>
          </div>

          {/* Related news with images */}
          {/* <aside ref={asideRef} className="pt-aside mt-8 w-full lg:mt-0"> */}
          {/* OLD (commented): <aside ref={asideRef} className="pt-aside mt-10 w-full"> */}
          {/* NEW: */}
          <aside ref={asideRef} className="pt-aside mt-8 w-full">
            <div className="pt-aside-inner">{sidebar}</div>
          </aside>
        </div>

        {/* Related News: 4 across with images, full width below the article */}
        {/* OLD (commented): {related && <div className="mt-10">{related}</div>} */}
        {/* NEW: */}
        {related && <div className="mt-8">{related}</div>}

        {/* CIO Executive Briefings horizontal bar (fills bottom space above footer) */}
        <section
          aria-label="Executive briefings"
          className="mt-8 border-t-[3px] border-slate-950 pt-4 pb-2"
        >
          <div className="mb-4 flex items-center justify-between">
            <p className="text-[12px] font-extrabold uppercase tracking-[0.12em] text-gray-950">
              CIO Executive Desk &amp; Sector Briefings
            </p>
            <Link
              to="/magazine"
              className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-red-700 hover:underline"
            >
              All Editions <ArrowRight size={11} />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                tag: "CIO Strategy",
                title: "Enterprise AI, Cloud Economics & Governance Playbook",
                to: "/technology",
              },
              {
                tag: "Global Markets",
                title: "Central Bank Policy, Sovereign Yields & Capital Flows",
                to: "/markets",
              },
              {
                tag: "Executive Print",
                title: "The Pride Times Monthly Leadership & Tech Magazine",
                to: "/magazine",
              },
              {
                tag: "Boardroom",
                title: "C-Suite Appointments, M&A Strategy & Governance",
                to: "/leadership-governance",
              },
            ].map((brief) => (
              <Link
                key={brief.tag}
                to={brief.to}
                className="group block border border-gray-200 bg-slate-50/70 p-4 transition-colors hover:border-gray-400 hover:bg-white"
              >
                <span className="block text-[10px] font-bold uppercase tracking-[0.12em] text-red-700">
                  {brief.tag}
                </span>
                <p className="mt-1.5 text-[14px] font-bold leading-snug text-gray-950 group-hover:underline">
                  {brief.title}
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* Ad 2: bottom of the page, above the footer (collapses cleanly when unfilled) */}
        <div className="mt-4 [&>div]:!my-0">
          <AdSenseUnit slot="7074798249" multiplex />
        </div>
      </div>
    </article>
  );
}

/* =========================================================
   PARAGRAPH HELPERS (unchanged)
   - A blank line starts a new paragraph.
   - Single line breaks inside a paragraph become spaces.
   - If a long block has no blank lines, it is split into
     paragraphs of about three sentences each.
========================================================= */

function toParagraphs(text: string): string[] {
  const explicit = text
    .split(/\n\s*\n/)
    .map((p) => p.replace(/\s*\n\s*/g, " ").trim())
    .filter(Boolean);

  if (explicit.length > 1) return explicit;

  const block = explicit[0] ?? "";
  const sentences =
    block.match(/[^.!?]+[.!?]+["”’)]?\s*|[^.!?]+$/g)
      ?.map((s) => s.trim())
      .filter(Boolean) ?? [];

  if (sentences.length <= 4) {
    return sentences.length ? [sentences.join(" ")] : [];
  }

  const paragraphs: string[] = [];
  for (let i = 0; i < sentences.length; i += 3) {
    paragraphs.push(sentences.slice(i, i + 3).join(" "));
  }
  return paragraphs;
}

/* =========================================================
   BLOG BODY
   Text styling lives in the <style> block of ArticleShell
   (.blog-prose). The dek is shown once, in the header.
========================================================= */

function BlogBody({ sections, category, bodyHtml }: {
  bodyHtml?: string;
  sections: BlogSection[];
  category: string;
  /** Kept for compatibility; the dek is already shown in the header. */
  intro?: string;
}) {
  if (bodyHtml && (!sections || sections.length === 0)) {
    return <div className="blog-prose" dangerouslySetInnerHTML={{ __html: bodyHtml }} />;
  }
  return (
    <div className="blog-prose">
      {sections.map((section, index) => (
        <Fragment key={`${section.heading}-${index}`}>
          <section className="scroll-mt-24">
            <h2 className="break-words">
              {formatSectionHeading(section.heading, category)}
            </h2>

            {toParagraphs(section.body).map((paragraph, pIndex) => (
              <p
                key={pIndex}
                className={`break-words${""
                  }`}
              >
                {paragraph}
              </p>
            ))}
          </section>

          {/* One in-article ad, after the first section */}
          {index === 0 && <AdSenseUnit slot="8042854193" inArticle />}
        </Fragment>
      ))}
    </div>
  );
}

/* =========================================================
   INLINE PULL QUOTE (inside the main article)
========================================================= */

function ArticleQuote({ text, by }: { text: string; by: string }) {
  return (
    /* OLD (commented): <blockquote className="my-7 rounded-r-xl border-l-4 border-red-600 bg-slate-50 px-5 py-4 not-italic"> */
    /* NEW: plain, thin black line, no background */
    <blockquote className="my-5 border-l-2 border-gray-950 py-1 pl-4 not-italic">
      {/* OLD (commented): <Quote size={16} className="mb-1.5 text-red-600" /> */}
      {/* NEW: */}
      <Quote size={14} className="mb-1.5 text-gray-400" />

      {/* OLD (commented): <p className="font-serif text-lg font-semibold leading-7 text-slate-900 sm:text-xl sm:leading-8"> */}
      {/* NEW: */}
      <p className="text-lg font-bold leading-snug tracking-tight text-gray-950 sm:text-xl">
        &ldquo;{text}&rdquo;
      </p>

      <footer className="mt-2 text-[10px] font-bold uppercase tracking-[0.1em] text-gray-500">
        {by}
      </footer>
    </blockquote>
  );
}

/* =========================================================
   ARTICLE SIDEBAR (ads)
   Desktop: two ads stacked, splitting the article's height.
   Tablet: side by side below the article. Mobile: stacked.
========================================================= */

/* AdSense unit types (must match the code):
   - 8042854193  In-article  -> only used with the inArticle prop
   - 5373718974  Display     -> side ad (top)
   - 6033028012  Display     -> side ad (top) for Manufacturing / Smart Cities / Supply Chain
   - 6810700989  Display     -> bottom banner
   - 5608262547  In-feed     -> not used here (needs in-feed code, not auto display) */
type SideAdSlots = {
  top: "5373718974" | "6033028012";
  bottom: "6810700989";
};

const defaultSideAdSlots: SideAdSlots = {
  top: "5373718974",
  bottom: "6810700989",
};

/* =========================================================
   MARKETS PANEL (sidebar)
   Same live data as the homepage and the ticker (getQuotes).
   Shows a skeleton while loading and hides itself if loading fails.
========================================================= */

type MarketRow = {
  symbol: string;
  value: string | number;
  change: string;
  up: boolean;
};

function MarketsPanel() {
  const [rows, setRows] = useState<MarketRow[]>([]);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;

    getQuotes()
      .then((data: any) => {
        if (!active) return;

        setRows(
          (data?.indices ?? []).slice(0, 4).map((item: any) => ({
            symbol: item.name,
            value: item.value,
            change: item.change,
            up: item.up,
          }))
        );
      })
      .catch((error: unknown) => {
        console.warn("Markets panel could not load:", error);
        if (active) setFailed(true);
      });

    return () => {
      active = false;
    };
  }, []);

  if (failed) return null;

  return (
    /* OLD (commented): dark panel
    <section aria-label="Markets" className="rounded-sm bg-black p-4 text-white">
      <div className="flex items-center justify-between border-b border-white/20 pb-2">
        <p className="text-[12px] font-bold uppercase tracking-[0.16em]">Markets</p>
        <span className="text-[10px] font-semibold uppercase tracking-wide text-gray-400">Indices</span>
      </div>
      rows used: divide-white/10, text-gray-100, text-gray-300, text-emerald-400, text-red-400
    </section>
    */
    /* NEW: light bordered panel, square corners */
    <section aria-label="Markets" className="border border-gray-300 p-4">
      <div className="flex items-center justify-between border-b border-gray-300 pb-2">
        <p className="text-[15px] font-bold tracking-tight text-gray-950">
          Markets
        </p>

        <span className="text-[10px] font-bold uppercase tracking-[0.1em] text-gray-500">
          Indices
        </span>
      </div>

      <div className="divide-y divide-gray-300">
        {rows.length === 0
          ? Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="flex items-center justify-between py-3">
              <span className="h-3 w-20 animate-pulse bg-gray-200" />
              <span className="h-3 w-24 animate-pulse bg-gray-200" />
            </div>
          ))
          : rows.map((row) => (
            <div
              key={row.symbol}
              className="flex items-center justify-between py-2.5"
            >
              <span className="text-[13px] font-bold text-gray-950">
                {row.symbol}
              </span>

              <span className="flex items-center gap-3">
                <span className="text-[13px] tabular-nums text-gray-600">
                  {row.value}
                </span>

                <span
                  className={`flex items-center gap-1 text-[11px] font-semibold tabular-nums ${row.up ? "text-emerald-600" : "text-red-600"
                    }`}
                >
                  {row.up ? (
                    <TrendingUp size={11} aria-hidden="true" />
                  ) : (
                    <TrendingDown size={11} aria-hidden="true" />
                  )}
                  {row.change}
                </span>
              </span>
            </div>
          ))}
      </div>

      <Link
        to="/markets"
        className="mt-2 inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.1em] text-gray-950 hover:underline"
      >
        View all markets
        <ArrowRight size={10} aria-hidden="true" />
      </Link>
    </section>
  );
}

function BlogSidebar({
  adSlots = defaultSideAdSlots,
}: {
  /* Kept optional so existing call sites still compile; the sidebar
     now only holds ads. */
  highlights?: string[];
  category?: string;
  section?: string;
  facts?: { label: string; value: string }[];
  quote?: { text: string; by: string };
  adSlots?: SideAdSlots;
  relatedItems?: {
    title: string;
    category: string;
    image?: string;
    href: string;
    date: string;
  }[];
}) {
  return (
    <div className="grid grid-cols-1 justify-items-center gap-5 sm:grid-cols-2 lg:h-full lg:grid-cols-1 lg:grid-rows-[minmax(0,1fr)_minmax(0,1fr)] lg:justify-items-stretch">
      <AdSenseUnit slot={adSlots.top} side />
      <AdSenseUnit slot={adSlots.bottom} side />
    </div>
  );
}

/* =========================================================
   SHARE ROW
   The extra "Back to ..." button was removed: the top bar
   already has one. Only the share button remains.
========================================================= */

function ShareRow({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  const [linkCopied, setLinkCopied] = useState(false);

  /* Copy the article link. Uses the clipboard API when available and falls back
     to a hidden text field when it is blocked (e.g. non-HTTPS or permissions). */
  async function copyArticleLink() {
    const url = window.location.href;
    let copied = false;

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
        copied = true;
      }
    } catch {
      copied = false;
    }

    if (!copied) {
      const field = document.createElement("textarea");
      field.value = url;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      try {
        copied = document.execCommand("copy");
      } catch {
        copied = false;
      }
      field.remove();
    }

    if (copied) {
      setLinkCopied(true);
      window.setTimeout(() => setLinkCopied(false), 2000);
    } else {
      window.prompt("Copy this link:", url);
    }
  }

  return (
    /* OLD (commented): <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-y border-slate-200 py-4"> */
    /* NEW: smaller gap */
    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-y border-gray-300 py-3">
      {/* OLD (commented): className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 transition-colors duration-200 hover:border-red-200 hover:bg-red-50 hover:text-red-700 ..." */}
      {/* NEW: square button */}
      <button
        type="button"
        onClick={() => {
          if (navigator.share) {
            navigator.share({
              title,
              text: description,
              url: window.location.href,
            }).catch((error) => {
              if (error?.name !== "AbortError") {
                console.warn("Unable to share:", error);
              }
            });
          } else {
            navigator.clipboard?.writeText(
              window.location.href
            );
          }
        }}
        className={`inline-flex cursor-pointer items-center gap-2 border border-black px-4 py-2 text-[11px] font-bold uppercase tracking-[0.1em] text-black transition-colors duration-200 hover:bg-black hover:text-white active:scale-[0.98] motion-reduce:active:scale-100 ${focusRing}`}
      >
        <Share2 size={14} />
        Share this post
      </button>

      <div className="flex items-center gap-1 text-slate-500">
        <a
          href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(typeof window !== "undefined" ? window.location.href : "")}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Share on X"
          className={`inline-flex h-8 w-8 items-center justify-center text-xs font-bold transition-colors duration-200 hover:bg-gray-100 hover:text-gray-950 ${focusRing}`}
        >
          X
        </a>
        <a
          href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(typeof window !== "undefined" ? window.location.href : "")}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Share on LinkedIn"
          className={`inline-flex h-8 w-8 items-center justify-center text-xs font-bold transition-colors duration-200 hover:bg-gray-100 hover:text-gray-950 ${focusRing}`}
        >
          in
        </a>
        <button
          type="button"
          aria-label="Copy link"
          onClick={copyArticleLink}
          title={linkCopied ? "Link copied" : "Copy link"}
          className={`inline-flex h-8 w-8 items-center justify-center transition-colors duration-200 hover:bg-gray-100 hover:text-gray-950 ${focusRing} ${linkCopied ? "text-green-600" : ""}`}
        >
          {linkCopied ? <Check size={14} /> : <Link2 size={14} />}
        </button>
      </div>
    </div>
  );
}

/* =========================================================
   RELATED POSTS
   Boxed cards removed: image, grey kicker, sans headline.
   Top spacing is kept tight so it follows the article directly.
========================================================= */

function RelatedPosts<
  T extends {
    id?: string;
    slug?: string;
    title: string;
    category?: string;
    dek?: string;
    excerpt?: string;
    image?: string;
    publishedAt?: string;
    time?: string;
  }
>({
  items,
  getHref,
  plainTitles = false,
}: {
  items: T[];
  getHref: (item: T) => string;
  /* Show the original headline instead of the rewritten blog title. */
  plainTitles?: boolean;
}) {
  if (!items.length) return null;

  return (
    <section aria-label="Related news" className="border-t-[3px] border-slate-950 pt-3">
      {/* OLD (commented): <h2 className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-950"> */}
      {/* NEW: */}
      <h2 className="text-[13px] font-extrabold uppercase tracking-[0.04em] text-gray-950">
        Related News
      </h2>

      {/* OLD (commented): <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"> */}
      {/* NEW: smaller gaps */}
      <div className="mt-3 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {items.slice(0, 4).map((item, index) => {
          /* OLD (commented): console.log("hereeee", item) — debug line removed */
          const image = item.image;
          const date = item.publishedAt ?? item.time;

          return (
            <Link
              key={item.id ?? item.slug ?? index}
              to={getHref(item)}
              className={`group block ${focusRing}`}
            >
              {image ? (
                <img
                  src={image}
                  alt=""
                  loading="lazy"
                  className="aspect-[16/10] w-full bg-gray-100 object-cover"
                />
              ) : (
                <div
                  aria-hidden="true"
                  className="aspect-[16/10] w-full bg-gray-900"
                />
              )}

              {/* OLD (commented): <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.16em] text-red-600"> */}
              {/* NEW: grey kicker */}
              <p className="mt-2.5 text-[10px] font-bold uppercase tracking-[0.1em] text-gray-500">
                {item.category ?? "The Pride Times"}
              </p>

              {/* OLD (commented): <h3 className="mt-1 break-words font-serif text-[17px] font-bold leading-snug text-slate-900 transition-colors duration-200 group-hover:text-red-700"> */}
              {/* NEW: sans headline, hover = underline */}
              <h3 className="mt-1 break-words text-[16px] font-bold leading-[1.2] tracking-tight text-gray-950 group-hover:underline">
                {plainTitles
                  ? item.title
                  : formatBlogTitle(
                    item.title,
                    item.category ?? "Business"
                  )}
              </h3>

              {date && (
                <p className="mt-1 text-[11px] text-gray-400">
                  {formatIsoDate(date)}
                </p>
              )}
            </Link>
          );
        })}
      </div>
    </section>
  );
}

/* =========================================================
   SPECIAL BLOGS
========================================================= */

function SpecialBlog({
  article,
}: {
  article: SpecialArticle;
}) {
  const related = specialArticlesForSection(
    article.section,
    article.id
  );

  const sectionPath = getSectionPath(article.section);
  const sectionName = getSectionName(article.section);

  const title = formatBlogTitle(
    article.title,
    article.category
  );

  return (
    <ArticleShell
      backTo={sectionPath}
      backLabel={sectionName}
      title={title}
      dek={article.dek}
      meta={
        <BlogMeta
          author={article.author}
          save={{ title: article.title, category: article.section }}
          date={article.publishedAt}
          updatedAt={(article as { updatedAt?: string }).updatedAt}
          readTime={estimateReadTime(
            article.dek,
            ...(article.sections ?? []).map((x) => x.heading + " " + x.body)
          )}
        />
      }
      share={{
        title,
        description: article.dek,
      }}
      sidebar={
        <BlogSidebar
          highlights={article.highlights}
          category={article.category}
          section={article.section}
          facts={article.keyFacts}
          relatedItems={related.map((item) => ({
            title: item.title,
            category: item.category,
            image: (item as { image?: string }).image,
            href: specialArticlePath(item.id),
            date: item.publishedAt,
          }))}
        />
      }
      related={
        <RelatedPosts
          items={related.length > 4 ? related.slice(4, 8) : related}
          getHref={(item) => specialArticlePath(item.id)}
        />
      }
    >
      {(article.keyFacts?.length || article.highlights?.length) ? (
        <section
          aria-label="Executive brief"
          className="mb-6 border border-slate-200 border-l-4 border-l-[#b91c1c] bg-slate-50/80 p-4 sm:p-5"
        >
          <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#b91c1c]">
            Executive Brief • Key Takeaways
          </p>
          {article.keyFacts && article.keyFacts.length > 0 && (
            <div className="mt-3 grid grid-cols-1 gap-3 border-b border-slate-200 pb-3 sm:grid-cols-3">
              {article.keyFacts.map((kf) => (
                <div key={kf.label}>
                  <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                    {kf.label}
                  </span>
                  <span className="mt-0.5 block text-[14px] font-extrabold text-slate-950">
                    {kf.value}
                  </span>
                </div>
              ))}
            </div>
          )}
          {article.highlights && article.highlights.length > 0 && (
            <ul className="mt-3 space-y-1.5 text-[13.5px] leading-relaxed text-slate-800">
              {article.highlights.map((h, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#b91c1c]" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      ) : null}

      <BlogBody
        bodyHtml={(article as { bodyHtml?: string }).bodyHtml}
        sections={article.sections ?? []}
        category={article.category}
      />
    </ArticleShell>
  );
}

/* =========================================================
   HOMEPAGE BLOGS
========================================================= */

function HomepageBlog({
  article,
}: {
  article: HomepageArticleType;
}) {
  const related = relatedHomepageArticles(article);

  const title = formatBlogTitle(
    article.title,
    article.category
  );

  const isExpandedAdCategory = [
    "Manufacturing",
    "Smart Cities",
    "Supply Chain",
  ].includes(article.category);

  return (
    <ArticleShell
      backTo="/"
      backLabel="Home"
      adSlots={{
        top: isExpandedAdCategory ? "6033028012" : "5373718974",
        bottom: "6810700989",
      }}
      title={title}
      /* OLD (commented): heroImage={(article as { image?: string }).image} — no heading image on article pages */
      dek={article.dek}
      meta={
        <BlogMeta
          author={article.author}
          save={{ title: article.title, category: article.category }}
          date={article.publishedAt}
          updatedAt={(article as { updatedAt?: string }).updatedAt}
          readTime={estimateReadTime(
            article.dek,
            ...(article.sections ?? []).map((x) => x.heading + " " + x.body)
          )}
        />
      }
      share={{
        title,
        description: article.dek,
      }}
      sidebar={
        <BlogSidebar
          highlights={article.highlights}
          category={article.category}
          section={article.category}
          adSlots={{
            top: isExpandedAdCategory ? "6033028012" : "5373718974",
            bottom: "6810700989",
          }}
          relatedItems={related.map((item) => ({
            title: item.title,
            category: item.category,
            image: item.image,
            href: articlePath(item.title),
            date: item.publishedAt,
          }))}
        />
      }
      related={
        <RelatedPosts
          items={related.length > 4 ? related.slice(4, 8) : related}
          getHref={(item) => articlePath(item.title)}
        />
      }
    >
      {(article.keyFacts?.length || article.highlights?.length) ? (
        <section
          aria-label="Executive brief"
          className="mb-6 border border-slate-200 border-l-4 border-l-[#b91c1c] bg-slate-50/80 p-4 sm:p-5"
        >
          <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#b91c1c]">
            Executive Brief • Key Takeaways
          </p>
          {article.keyFacts && article.keyFacts.length > 0 && (
            <div className="mt-3 grid grid-cols-1 gap-3 border-b border-slate-200 pb-3 sm:grid-cols-3">
              {article.keyFacts.map((kf) => (
                <div key={kf.label}>
                  <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                    {kf.label}
                  </span>
                  <span className="mt-0.5 block text-[14px] font-extrabold text-slate-950">
                    {kf.value}
                  </span>
                </div>
              ))}
            </div>
          )}
          {article.highlights && article.highlights.length > 0 && (
            <ul className="mt-3 space-y-1.5 text-[13.5px] leading-relaxed text-slate-800">
              {article.highlights.map((h, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#b91c1c]" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      ) : null}

      <BlogBody
        bodyHtml={(article as { bodyHtml?: string }).bodyHtml}
        sections={article.sections ?? []}
        category={article.category}
      />
    </ArticleShell>
  );
}

/* =========================================================
   GLOBAL CORPORATE NEWS DIGEST ARTICLE
   Full inner article for every homepage story.
========================================================= */

function DigestBlog({
  article,
}: {
  article: HomepageArticleType;
}) {
  const digest = article.digest;

  if (!digest) return null;

  const related = relatedHomepageArticles(article);

  return (
    <ArticleShell
      backTo="/"
      backLabel="Home"
      crumbs={[
        { label: "Home", to: "/" },
        { label: digest.sectionName, to: digest.sectionPath },
        { label: article.title },
      ]}
      topRight={
        <Link
          to={digest.sectionPath}
          className={`text-xs font-semibold text-slate-500 transition-colors duration-200 hover:text-gray-950 hover:underline ${focusRing}`}
        >
          More in {digest.sectionName}
        </Link>
      }
      title={article.title}
      /* OLD (commented): heroImage={(article as { image?: string }).image} — no heading image on article pages */
      dek={
        <span className="font-medium text-slate-700">{digest.lede}</span>
      }
      meta={
        <BlogMeta
          location={digest.location}
          author={article.author}
          save={{ title: article.title, category: article.category }}
          date={article.publishedAt}
          updatedAt={(article as { updatedAt?: string }).updatedAt}
          readTime={estimateReadTime(
            article.dek,
            ...(article.sections ?? []).map((x) => x.heading + " " + x.body)
          )}
        />
      }
      share={{
        title: article.title,
        description: digest.lede,
      }}
      sidebar={
        <BlogSidebar
          highlights={article.highlights}
          category={article.category}
          section={article.category}
          facts={digest.keyFacts}
          quote={digest.quote}
          relatedItems={related.map((item) => ({
            title: item.title,
            category: item.category,
            image: item.image,
            href: `/article/${item.slug}`,
            date: item.publishedAt,
          }))}
        />
      }
      related={
        <RelatedPosts
          items={related.length > 4 ? related.slice(4, 8) : related}
          plainTitles
          getHref={(item) => `/article/${item.slug}`}
        />
      }
    >
      <div className="blog-prose">
        {digest.body.map((paragraph, index) => (
          <Fragment key={`${index}-${paragraph.slice(0, 24)}`}>
            <p className={`break-words${index === 0 ? " drop-cap" : ""}`}>
              {paragraph.replace(/\s*\n\s*/g, " ").trim()}
            </p>

            {digest.quote && index === digest.quoteAfter && (
              <ArticleQuote
                text={digest.quote.text}
                by={digest.quote.by}
              />
            )}

            {/* One in-article ad, after the second paragraph */}
            {index === 1 && <AdSenseUnit slot="8042854193" inArticle />}
          </Fragment>
        ))}
      </div>
    </ArticleShell>
  );
}

/* =========================================================
   DATE / SECTION HELPERS
========================================================= */

function formatIsoDate(value: string) {
  const parsed = new Date(value);

  if (Number.isNaN(parsed.getTime())) {
    return value;
  }

  return parsed.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function backToLabel(path: string) {
  if (path === "/business-news") {
    return "Business";
  }

  if (path === "/technology") {
    return "Technology";
  }

  if (path === "/it") {
    return "Enterprise IT";
  }

  if (path === "/software") {
    return "Software";
  }

  if (path === "/science") {
    return "Science";
  }

  return "Home";
}

/* =========================================================
   BUSINESS / TECHNOLOGY BLOGS
========================================================= */

function MagazineBlog({
  article,
  backTo,
}: {
  article: EditorialArticle;
  backTo: string;
}) {
  const isBusiness = "time" in article;

  const dek = article.excerpt ?? "";

  const dateLabel = isBusiness
    ? (article as BusinessArticle).time
    : (article as TechnologyArticle).publishedAt;

  const updatedAt = (article as { updatedAt?: string }).updatedAt;

  const readTime = estimateReadTime(
    dek,
    ...(article.sections ?? []).map((x) => x.heading + " " + x.body)
  );

  const keyFacts = isBusiness
    ? undefined
    : (article as TechnologyArticle).keyFacts;

  const related = isBusiness
    ? getRelatedBusinessArticles(
      article as BusinessArticle
    )
    : getRelatedTechnologyArticles(
      article as TechnologyArticle
    );

  const relatedPath = (story: EditorialArticle) =>
    isBusiness
      ? `/article/${story.id}`
      : technologyArticlePath(story.id);

  const sectionLabel = backToLabel(backTo);

  const title = formatBlogTitle(
    article.title,
    article.category
  );

  return (
    <ArticleShell
      backTo={backTo}
      backLabel={sectionLabel}
      title={title}
      dek={dek || undefined}
      meta={
        <BlogMeta
          author={article.author}
          save={{ title, category: (article as { category?: string }).category ?? "" }}
          date={dateLabel}
          updatedAt={updatedAt}
          readTime={readTime}
        />
      }
      share={{
        title,
        description: dek,
      }}
      sidebar={
        <BlogSidebar
          highlights={article.highlights}
          category={article.category}
          section={sectionLabel}
          facts={keyFacts}
          relatedItems={related.map((story) => ({
            title: story.title,
            category: story.category,
            image: (story as { image?: string }).image,
            href: relatedPath(story),
            date: "time" in story ? story.time : story.publishedAt,
          }))}
        />
      }
      related={
        <RelatedPosts
          items={related.length > 4 ? related.slice(4, 8) : related}
          getHref={relatedPath}
        />
      }
    >
      {(article.keyFacts?.length || article.highlights?.length) ? (
        <section
          aria-label="Executive brief"
          className="mb-6 border border-slate-200 border-l-4 border-l-[#b91c1c] bg-slate-50/80 p-4 sm:p-5"
        >
          <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#b91c1c]">
            Executive Brief • Key Takeaways
          </p>
          {article.keyFacts && article.keyFacts.length > 0 && (
            <div className="mt-3 grid grid-cols-1 gap-3 border-b border-slate-200 pb-3 sm:grid-cols-3">
              {article.keyFacts.map((kf) => (
                <div key={kf.label}>
                  <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                    {kf.label}
                  </span>
                  <span className="mt-0.5 block text-[14px] font-extrabold text-slate-950">
                    {kf.value}
                  </span>
                </div>
              ))}
            </div>
          )}
          {article.highlights && article.highlights.length > 0 && (
            <ul className="mt-3 space-y-1.5 text-[13.5px] leading-relaxed text-slate-800">
              {article.highlights.map((h, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#b91c1c]" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      ) : null}

      <BlogBody
        bodyHtml={(article as { bodyHtml?: string }).bodyHtml}
        sections={article.sections ?? []}
        category={article.category}
      />
    </ArticleShell>
  );
}

/* =========================================================
   ARTICLE ROUTER
========================================================= */

export function ArticleDetailPage() {
  const { id } = useParams<{ id: string }>();

  /*
   * SCROLL-TO-TOP FIX
   *
   * When a user clicks a related article, React Router may
   * reuse this component instead of mounting a new instance.
   *
   * This effect resets the scroll position whenever the
   * article ID changes.
   */
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "auto",
    });
  }, [id]);

  /*
   * MERGERS & ACQUISITIONS INTEGRATION
   *
   * Check whether this article ID belongs to the M&A data.
   *
   * If it does, redirect to the dedicated M&A article page.
   * The dedicated page is responsible for rendering the
   * M&A article design and content.
   *
   * This allows M&A articles to open correctly even when
   * their links use the general /article/:id route.
   */
  if (id && getMAArticleBySlug(id)) {
    return (
      <Navigate
        to={`/mergers-acquisitions/${id}`}
        replace
      />
    );
  }

  /* Keyed by article ID so every new article fully remounts,
     including its ad slots. */
  return <Fragment key={id}>{renderArticle(id)}</Fragment>;
}

function renderArticle(id: string | undefined): ReactNode {
  /* SPECIAL ARTICLES */
  const specialArticle = getSpecialArticleById(id);

  if (specialArticle) {
    return <SpecialBlog article={specialArticle} />;
  }

  /* HOMEPAGE ARTICLES */
  const homepageArticle = getHomepageArticleBySlug(id);

  if (homepageArticle) {
    return homepageArticle.digest ? (
      <DigestBlog article={homepageArticle} />
    ) : (
      <HomepageBlog article={homepageArticle} />
    );
  }

  /* BUSINESS ARTICLES */
  const businessArticle = getBusinessArticleById(id);

  if (businessArticle) {
    return (
      <MagazineBlog
        article={businessArticle}
        backTo="/business-news"
      />
    );
  }

  /* TECHNOLOGY ARTICLES */
  const technologyArticle = getTechnologyArticleById(id);

  if (technologyArticle) {
    return (
      <MagazineBlog
        article={technologyArticle}
        backTo="/technology"
      />
    );
  }

  /* IT / SOFTWARE / SCIENCE VERTICAL ARTICLES */
  const techVerticalArticle = getTechVerticalArticleById(id);

  if (techVerticalArticle) {
    return (
      <MagazineBlog
        article={techVerticalArticle}
        backTo={TECH_VERTICAL_META[techVerticalArticle.vertical].path}
      />
    );
  }

  /* FALLBACK DIGEST ARTICLE */
  if (id) {
    const targetClean = id.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const digestMatch =
      getDigestArticleBySlug(id) ||
      digestArticles.find((d) => {
        if (d.id.toLowerCase() === id.toLowerCase()) return true;
        const dClean = d.id.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
        if (dClean === targetClean) return true;
        const slug = articleSlug(d.title).toLowerCase();
        return slug === targetClean || slug === id.toLowerCase();
      });

    if (digestMatch) {
      const hpArticle = toHomepageArticle(digestMatch);
      return <DigestBlog article={hpArticle} />;
    }
  }

  /* ARTICLE NOT FOUND */
  return (
    <div className="mx-auto max-w-3xl px-4 py-24 text-center antialiased sm:px-6">
      {/* OLD (commented): <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-red-600"> */}
      {/* NEW: */}
      <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-gray-500">
        The Pride Times Blog
      </p>

      {/* OLD (commented): <h1 className="mt-4 font-serif text-3xl font-bold tracking-tight text-slate-950"> */}
      {/* NEW: */}
      <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-gray-950">
        We couldn't find this post
      </h1>

      <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-slate-500">
        The post may have moved or its link may be outdated.
      </p>

      {/* OLD (commented): className="... rounded-full bg-slate-950 px-5 py-3 text-xs font-semibold text-white ... hover:bg-red-600" */}
      {/* NEW: */}
      <Link
        to="/"
        className={`mt-7 inline-flex items-center gap-2 border border-black bg-black px-5 py-3 text-[11px] font-bold uppercase tracking-[0.1em] text-white transition-colors duration-200 hover:bg-white hover:text-black ${focusRing}`}
      >
        <ArrowLeft size={14} />
        Back to home
      </Link>
    </div>
  );
}
