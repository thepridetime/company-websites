import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Globe,
  LayoutGrid,
  Lock,
  Maximize2,
  Minimize2,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { magazineArticles } from "./MagazinePage";
import { useAuth } from "../../context/AuthContext";

interface FlipPageItem {
  pageNumber: number;
  kind: "cover" | "opener" | "image" | "editorial" | "back";
  image?: string;
  isTopicPhoto?: boolean;
  paragraphs?: string[];
  isStoryEnd?: boolean;
  emptyPx?: number;
}

const TOPIC_PHOTO_CATEGORIES: Record<string, string[]> = {
  dental_wellness: [
    "/editorial/verified-magazine-2026/dental_clinic_05.jpg",
    "/editorial/ai-magazine-2026/ai_health_clinic.jpg",
  ],
  healthcare_biotech: [
    "/editorial/ai-magazine-2026/ai_health_clinic.jpg",
    "/editorial/verified-2026/09_executive_boardroom_2.jpg",
    "/editorial/verified-books-media-2026/15_stockholm_nobel_hall.jpg",
  ],
  vastu_numerology_coaching: [
    "/editorial/verified-books-media-2026/01_library_books.jpg",
    "/editorial/verified-books-media-2026/02_nypl_reading_room.jpg",
    "/editorial/verified-books-media-2026/07_author_book_signing.jpg",
    "/editorial/verified-magazine-2026/edu_library_03.jpg",
  ],
  eco_agro_water: [
    "/editorial/verified-magazine-2026/eco_farm_11.jpg",
    "/editorial/verified-books-media-2026/17_solar_farm_india.jpg",
    "/editorial/verified-2026/07_power_grid_substation.jpg",
    "/editorial/verified-markets-2026/02_lng_tanker_energy.jpg",
  ],
  ai_software_saas: [
    "/editorial/ai-magazine-2026/ai_tech_enterprise.jpg",
    "/editorial/verified-2026/01_enterprise_ai_datacenter.jpg",
    "/editorial/verified-2026/01_enterprise_ai_datacenter_2.jpg",
    "/editorial/verified-2026/02_cybersecurity_soc.jpg",
  ],
  semiconductors_robotics: [
    "/editorial/verified-2026/05_semiconductor_wafer.jpg",
    "/editorial/verified-2026/05_semiconductor_wafer_2.jpg",
    "/editorial/verified-2026/03_automotive_factory_ai.jpg",
    "/editorial/verified-markets-2026/06_robotics_tech.jpg",
    "/editorial/verified-books-media-2026/13_taipei_computex.jpg",
  ],
  maritime_logistics: [
    "/editorial/verified-magazine-2026/biz_port_07.jpg",
    "/editorial/verified-markets-2026/02_lng_tanker_energy.jpg",
    "/editorial/verified-markets-2026/02_lng_tanker_energy_2.jpg",
    "/editorial/verified-books-media-2026/14_singapore_marina_bay.jpg",
  ],
  finance_markets: [
    "/editorial/ai-magazine-2026/ai_biz_skyline.jpg",
    "/editorial/verified-2026/10_global_tech_markets.jpg",
    "/editorial/verified-2026/10_global_tech_markets_2.jpg",
    "/editorial/verified-markets-2026/04_global_ma_markets.jpg",
    "/editorial/verified-markets-2026/04_global_ma_markets_2.jpg",
  ],
  education_publishing: [
    "/editorial/verified-magazine-2026/edu_library_03.jpg",
    "/editorial/verified-magazine-2026/edu_lecture_04.jpg",
    "/editorial/verified-books-media-2026/01_library_books.jpg",
    "/editorial/verified-books-media-2026/02_nypl_reading_room.jpg",
    "/editorial/verified-books-media-2026/07_author_book_signing.jpg",
  ],
  leadership_enterprise: [
    "/editorial/verified-2026/09_executive_boardroom.jpg",
    "/editorial/verified-2026/09_executive_boardroom_2.jpg",
    "/editorial/verified-books-media-2026/10_wef_davos.jpg",
    "/editorial/verified-books-media-2026/11_bharat_mandapam_delhi.jpg",
    "/editorial/verified-2026/04_jakarta_skyline_infra.jpg",
  ],
};

function getTopicMatchedPhotos(issue: { headline: string; dek?: string; category: string; content?: string }): string[] {
  const haystack = `${issue.category} ${issue.headline} ${issue.dek ?? ""} ${(issue.content ?? "").slice(0, 800)}`.toLowerCase();
  if (/(dental|dentist|niraamay|orofacial|sleep health|yogashastra)/.test(haystack)) {
    return TOPIC_PHOTO_CATEGORIES.dental_wellness;
  }
  if (/(vastu|numerology|numericcvaastu|career coach)/.test(haystack)) {
    return TOPIC_PHOTO_CATEGORIES.vastu_numerology_coaching;
  }
  if (/(water|agroforestry|vertical farm|climate|ecosystem|solar|sustainability|renewable|energy)/.test(haystack)) {
    return TOPIC_PHOTO_CATEGORIES.eco_agro_water;
  }
  if (/(maritime|shipping|port|waterways|supply chain|logistics)/.test(haystack)) {
    return TOPIC_PHOTO_CATEGORIES.maritime_logistics;
  }
  if (/(semiconductor|chip|wafer|robot|manufacturing|factory|hardware)/.test(haystack)) {
    return TOPIC_PHOTO_CATEGORIES.semiconductors_robotics;
  }
  if (/(healthcare|medical|biotech|clinic|patient|pharma)/.test(haystack)) {
    return TOPIC_PHOTO_CATEGORIES.healthcare_biotech;
  }
  if (/(education|university|student|school|library|book|author|learning)/.test(haystack)) {
    return TOPIC_PHOTO_CATEGORIES.education_publishing;
  }
  if (/(software|saas|digital|cyber|cloud|artificial intelligence|\bai\b|tech)/.test(haystack)) {
    return TOPIC_PHOTO_CATEGORIES.ai_software_saas;
  }
  if (/(finance|market|investment|capital|bank|ipo|stock)/.test(haystack)) {
    return TOPIC_PHOTO_CATEGORIES.finance_markets;
  }
  return TOPIC_PHOTO_CATEGORIES.leadership_enterprise;
}

interface TypographyPreset {
  id: "standard" | "compact" | "relaxed";
  openerTextClass: string;
  openerGapClass: string;
  editorialTextClass: string;
  editorialGapClass: string;
  subheadOpenerClass: string;
  subheadEditorialClass: string;
}

const TYPOGRAPHY_PRESETS: Record<TypographyPreset["id"], TypographyPreset> = {
  standard: {
    id: "standard",
    openerTextClass: "text-[11.5px] leading-[1.58] sm:text-[12px]",
    openerGapClass: "space-y-2",
    editorialTextClass: "text-[11.8px] leading-[1.64] sm:text-[12.2px]",
    editorialGapClass: "space-y-2.5",
    subheadOpenerClass: "pt-0.5 text-[12.5px] sm:text-[13px]",
    subheadEditorialClass: "pt-1 text-[13px] sm:text-[13.8px]",
  },
  compact: {
    id: "compact",
    openerTextClass: "text-[11px] leading-[1.5] sm:text-[11.4px]",
    openerGapClass: "space-y-1.5",
    editorialTextClass: "text-[11.2px] leading-[1.54] sm:text-[11.5px]",
    editorialGapClass: "space-y-2",
    subheadOpenerClass: "pt-0.5 text-[12px] sm:text-[12.5px]",
    subheadEditorialClass: "pt-0.5 text-[12.5px] sm:text-[13px]",
  },
  relaxed: {
    id: "relaxed",
    openerTextClass: "text-[12.2px] leading-[1.68] sm:text-[12.8px]",
    openerGapClass: "space-y-3",
    editorialTextClass: "text-[12.2px] leading-[1.7] sm:text-[12.8px]",
    editorialGapClass: "space-y-3",
    subheadOpenerClass: "pt-1 text-[13.5px] sm:text-[14px]",
    subheadEditorialClass: "pt-1 text-[13.8px] sm:text-[14.5px]",
  },
};

function isLinkInfoBlock(text: string): boolean {
  const hasUrl = /(https?:\/\/[^\s|]+|www\.[^\s|]+|\b[a-z0-9-]+\.(?:com|in|co\.in|org|net|io|ai)\b)/i.test(text);
  const hasMetaPrefix = /^(Company|Website|Founder|Location|Contact|Email|LinkedIn|Instagram|Follow|Connect)\s*:/i.test(text) || text.includes("Website:") || text.includes(" | ");
  return hasUrl && hasMetaPrefix;
}

function normalizeHref(raw: string): string {
  const cleaned = raw.replace(/[.,;)]+$/, "");
  if (/^https?:\/\//i.test(cleaned)) return cleaned;
  return `https://${cleaned}`;
}

function renderInlineTextWithLinks(text: string): React.ReactNode {
  const urlRegex = /(https?:\/\/[^\s|,;)]+|www\.[^\s|,;)]+|\b[a-z0-9-]+\.(?:com|in|co\.in|org|net|io|ai)(?:\/[^\s|,;)]*)?)/gi;
  const parts = text.split(urlRegex);
  if (parts.length === 1) return text;

  return parts.map((part, idx) => {
    if (urlRegex.test(part)) {
      urlRegex.lastIndex = 0;
      const href = normalizeHref(part);
      const displayUrl = part.length > 44 ? part.replace(/\?.*$/, "") : part;
      return (
        <a
          key={idx}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="inline-flex items-center gap-0.5 font-semibold text-[#ED1C24] underline decoration-[#ED1C24]/50 underline-offset-2 transition-colors hover:text-[#111111]"
        >
          <span>{displayUrl}</span>
          <ExternalLink size={10} className="inline shrink-0" />
        </a>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

function isBulletLine(text: string): boolean {
  return /^(?:[-•*]|\d+\.)\s/.test(text);
}

function renderEditorialBlock(
  para: string,
  idx: number,
  isOpener = false,
  preset: TypographyPreset = TYPOGRAPHY_PRESETS.standard
): React.ReactNode {
  if (isSubheading(para)) {
    return (
      <h3
        key={idx}
        className={`border-l-2 border-[#ED1C24] pl-2 ${
          isOpener ? preset.subheadOpenerClass : preset.subheadEditorialClass
        } font-serif font-bold leading-snug text-[#111111]`}
      >
        {para}
      </h3>
    );
  }

  if (isLinkInfoBlock(para)) {
    const segments = para
      .split(/\s*\|\s*|\n+/)
      .map((s) => s.trim())
      .filter(Boolean);

    return (
      <div
        key={idx}
        onClick={(e) => e.stopPropagation()}
        className="mt-2 border border-[#E2DDD3] border-l-[3px] border-l-[#ED1C24] bg-[#F5F2EB] px-3.5 py-2.5 text-left"
      >
        <div className="mb-1.5 flex items-center gap-1.5 text-[9.5px] font-extrabold uppercase tracking-[0.16em] text-[#ED1C24]">
          <Globe size={11} />
          <span>Featured Profile &amp; Links</span>
        </div>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[11px] text-gray-800">
          {segments.map((seg, sIdx) => (
            <span key={sIdx} className="inline-flex items-center gap-1 font-medium">
              {renderInlineTextWithLinks(seg)}
            </span>
          ))}
        </div>
      </div>
    );
  }

  return (
    <p key={idx} className={isBulletLine(para) ? "text-left" : "text-justify"}>
      {renderInlineTextWithLinks(para)}
    </p>
  );
}

/**
 * Normalizes raw article text into clean renderable blocks, splitting multi-paragraph
 * blocks that only used single newlines (except Link Info boxes which stay unified).
 */
function extractArticleBlocks(rawContent: string): string[] {
  const rough = (rawContent ?? "")
    .split(/\n\s*\n/)
    .map((b) => b.trim())
    .filter(Boolean);

  const normalized: string[] = [];
  for (const block of rough) {
    if (!isLinkInfoBlock(block) && block.includes("\n") && (block.length > 420 || /^[-•*]/m.test(block))) {
      const lines = block
        .split(/\n+/)
        .map((l) => l.trim())
        .filter(Boolean);
      normalized.push(...lines);
    } else {
      normalized.push(block);
    }
  }
  return normalized;
}

/**
 * Finds sentence boundaries in a plain prose paragraph so oversized blocks can fill
 * remaining page height without leaving awkward whitespace or scrollbars.
 */
function getSentenceCutOffsets(text: string): number[] {
  const cuts: number[] = [];
  const re = /[.!?]["”'’)]*\s+(?=[A-Z0-9“"'(])/g;
  let match: RegExpExecArray | null;
  while ((match = re.exec(text)) !== null) {
    const splitPos = match.index + match[0].length;
    const headLen = text.slice(0, splitPos).trim().length;
    const tailLen = text.slice(splitPos).trim().length;
    if (headLen >= 100 && tailLen >= 90) {
      cuts.push(splitPos);
    }
  }
  return cuts;
}

interface SheetMetrics {
  vw: number;
  vh: number;
  isMobile: boolean;
  sheetW: number;
  sheetH: number;
}

function computeSheetMetrics(vw: number, vh: number): SheetMetrics {
  const mobile = vw < 768;
  if (mobile) {
    let sheetW = Math.min(Math.round(vw * 0.88), 420);
    let sheetH = Math.round(sheetW * (4 / 3));
    const maxMobH = Math.max(360, Math.round(vh * 0.72));
    if (sheetH > maxMobH) {
      sheetH = maxMobH;
      sheetW = Math.round(sheetH * 0.75);
    }
    return { vw, vh, isMobile: true, sheetW, sheetH };
  }

  const maxSpreadW = Math.max(540, vw - 128);
  const maxDeskH = Math.min(Math.round(vh * 0.76), 620);
  const widthCapH = Math.floor((maxSpreadW / 2) * (4 / 3));
  const sheetH = Math.max(420, Math.min(maxDeskH, widthCapH));
  const sheetW = Math.round(sheetH * 0.75);
  return { vw, vh, isMobile: false, sheetW, sheetH };
}

function blockToMeasureHtml(para: string, isOpener: boolean, preset: TypographyPreset): string {
  const esc = (s: string) =>
    s
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  if (isSubheading(para)) {
    const cls = isOpener ? preset.subheadOpenerClass : preset.subheadEditorialClass;
    return `<h3 class="border-l-2 border-[#ED1C24] pl-2 ${cls} font-serif font-bold leading-snug text-[#111111]">${esc(para)}</h3>`;
  }

  if (isLinkInfoBlock(para)) {
    const segments = para
      .split(/\s*\|\s*|\n+/)
      .map((s) => s.trim())
      .filter(Boolean);
    const segHtml = segments
      .map((seg) => `<span class="inline-flex items-center gap-1 font-medium">${esc(seg)}</span>`)
      .join("");
    return `<div class="mt-2 border border-[#E2DDD3] border-l-[3px] border-l-[#ED1C24] bg-[#F5F2EB] px-3.5 py-2.5 text-left">
      <div class="mb-1.5 flex items-center gap-1.5 text-[9.5px] font-extrabold uppercase tracking-[0.16em] text-[#ED1C24]"><span>Featured Profile &amp; Links</span></div>
      <div class="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[11px] text-gray-800">${segHtml}</div>
    </div>`;
  }

  const align = isBulletLine(para) ? "text-left" : "text-justify";
  return `<p class="${align}">${esc(para)}</p>`;
}

interface MeasuredPackResult {
  preset: TypographyPreset;
  openerParagraphs: string[];
  pages: string[][];
  lastFillRatio: number;
  lastEmptyPx: number;
  openerEmptyPx: number;
}

function measureAndPackIssue(
  rawBlocks: string[],
  issue: (typeof magazineArticles)[number],
  metrics: SheetMetrics
): MeasuredPackResult {
  if (typeof document === "undefined" || rawBlocks.length === 0) {
    return {
      preset: TYPOGRAPHY_PRESETS.standard,
      openerParagraphs: rawBlocks,
      pages: [],
      lastFillRatio: 1,
      lastEmptyPx: 0,
      openerEmptyPx: 0,
    };
  }

  const esc = (s: string) =>
    s
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  const sandbox = document.createElement("div");
  sandbox.style.position = "fixed";
  sandbox.style.left = "-99999px";
  sandbox.style.top = "0";
  sandbox.style.width = `${metrics.sheetW}px`;
  sandbox.style.height = `${metrics.sheetH}px`;
  sandbox.style.visibility = "hidden";
  sandbox.style.pointerEvents = "none";
  sandbox.style.zIndex = "-1";
  document.body.appendChild(sandbox);

  const measureAvailableAndRun = (preset: TypographyPreset): MeasuredPackResult => {
    const padCls = metrics.isMobile ? "p-5" : "p-6";

    // 1. Measure Opener body box height using nested content wrapper matching renderSheet exactly
    sandbox.innerHTML = `
      <div class="relative flex h-full w-full flex-col bg-[#FAF9F7] ${padCls}">
        <div class="flex items-center justify-between border-b-2 border-[#111111] pb-1.5">
          <span class="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#ED1C24]">${esc(issue.category)} · Cover Feature</span>
          <span class="text-[10px] font-bold uppercase tracking-wider text-gray-500">${esc(issue.editionLabel ?? "")}</span>
        </div>
        <h2 class="mt-2.5 font-serif text-[17px] font-bold leading-snug text-[#111111] sm:text-[19px]">${esc(issue.headline)}</h2>
        ${issue.dek ? `<p class="mt-1 text-[11.5px] font-medium leading-snug text-gray-600 sm:text-[12px]">${esc(issue.dek)}</p>` : ""}
        <div class="mt-2 flex items-center justify-between border-y border-gray-200 py-1 text-[9.5px] font-semibold uppercase tracking-wider text-gray-500">
          <span>By ${esc(issue.author)}</span>
          <span>${esc(issue.readTime)}</span>
        </div>
        <div id="__measure_outer" class="mt-2.5 flex flex-1 min-h-0 flex-col justify-between overflow-hidden">
          <div id="__measure_inner" class="${preset.openerGapClass} ${preset.openerTextClass} text-gray-800"></div>
        </div>
        <div class="mt-2 flex items-center justify-between border-t border-gray-200 pt-1.5 text-[10px] font-semibold text-gray-400">
          <span>www.thepridetime.com</span><span>2</span>
        </div>
      </div>
    `;
    const openerOuterEl = sandbox.querySelector("#__measure_outer") as HTMLElement;
    const openerBodyEl = sandbox.querySelector("#__measure_inner") as HTMLElement;
    const openerAvailH = Math.max(120, Math.floor(openerOuterEl.clientHeight) - 8);

    const doesSliceFit = (targetEl: HTMLElement, maxH: number, slice: string[], isOpener: boolean): { fits: boolean; usedH: number } => {
      targetEl.innerHTML = slice.map((b) => blockToMeasureHtml(b, isOpener, preset)).join("");
      const usedH = Math.ceil(targetEl.getBoundingClientRect().height);
      return { fits: usedH <= maxH, usedH };
    };

    const queue = [...rawBlocks];
    const openerParagraphs: string[] = [];
    let openerUsedH = 0;

    while (queue.length > 0) {
      const next = queue[0];
      const testWhole = doesSliceFit(openerBodyEl, openerAvailH, [...openerParagraphs, next], true);
      if (testWhole.fits) {
        // Guard against orphan subheading at bottom of opener without any of its following paragraph
        if (isSubheading(next) && queue.length > 1) {
          const withFollowing = doesSliceFit(openerBodyEl, openerAvailH, [...openerParagraphs, next, queue[1]], true);
          if (!withFollowing.fits) {
            const nextCuts = !isSubheading(queue[1]) && !isLinkInfoBlock(queue[1]) && !isBulletLine(queue[1])
              ? getSentenceCutOffsets(queue[1])
              : [];
            let fitHead: string | null = null;
            let fitTail: string | null = null;
            for (let c = nextCuts.length - 1; c >= 0; c--) {
              const h = queue[1].slice(0, nextCuts[c]).trim();
              const t = queue[1].slice(nextCuts[c]).trim();
              if (doesSliceFit(openerBodyEl, openerAvailH, [...openerParagraphs, next, h], true).fits) {
                fitHead = h;
                fitTail = t;
                break;
              }
            }
            if (fitHead && fitTail) {
              openerParagraphs.push(next, fitHead);
              openerUsedH = doesSliceFit(openerBodyEl, openerAvailH, openerParagraphs, true).usedH;
              queue.splice(0, 2, fitTail);
              break;
            }
            if (openerParagraphs.length > 0) break;
          }
        }
        openerParagraphs.push(next);
        openerUsedH = testWhole.usedH;
        queue.shift();
      } else {
        // Try sentence split on plain prose paragraph to maximize opener fill cleanly
        const remainingPx = openerAvailH - openerUsedH;
        if (remainingPx >= 76 && !isSubheading(next) && !isLinkInfoBlock(next) && !isBulletLine(next)) {
          const cuts = getSentenceCutOffsets(next);
          let bestIdx = -1;
          for (let c = cuts.length - 1; c >= 0; c--) {
            const head = next.slice(0, cuts[c]).trim();
            const res = doesSliceFit(openerBodyEl, openerAvailH, [...openerParagraphs, head], true);
            if (res.fits) {
              bestIdx = cuts[c];
              openerUsedH = res.usedH;
              break;
            }
          }
          if (bestIdx > 0) {
            openerParagraphs.push(next.slice(0, bestIdx).trim());
            queue[0] = next.slice(bestIdx).trim();
            break;
          }
        }
        if (openerParagraphs.length === 0) {
          openerParagraphs.push(next);
          openerUsedH = testWhole.usedH;
          queue.shift();
        }
        break;
      }
    }

    // 2. Measure Editorial body box height using nested content wrapper matching renderSheet exactly
    sandbox.innerHTML = `
      <div class="relative flex h-full w-full flex-col bg-[#FFFEFC] ${padCls}">
        <div class="mb-2.5 flex items-center justify-between border-b border-gray-200 pb-1.5 text-[9.5px] font-bold uppercase tracking-widest text-gray-400">
          <span class="truncate pr-2 text-[#111111]">${esc(issue.category)} Feature</span>
          <span>${esc(issue.editionLabel ?? "")}</span>
        </div>
        <div id="__measure_ed_outer" class="flex flex-1 min-h-0 flex-col justify-between overflow-hidden">
          <div id="__measure_ed_inner" class="${preset.editorialGapClass} ${preset.editorialTextClass} text-gray-800"></div>
        </div>
        <div class="mt-2 flex items-center justify-between border-t border-gray-200 pt-1.5 text-[10px] font-semibold text-gray-400">
          <span>The Pride Times</span><span>3</span>
        </div>
      </div>
    `;
    const edOuterEl = sandbox.querySelector("#__measure_ed_outer") as HTMLElement;
    const edBodyEl = sandbox.querySelector("#__measure_ed_inner") as HTMLElement;
    const edAvailH = Math.max(150, Math.floor(edOuterEl.clientHeight) - 8);

    const pages: string[][] = [];
    const pageHeights: number[] = [];

    while (queue.length > 0) {
      const current: string[] = [];
      let curH = 0;

      while (queue.length > 0) {
        const next = queue[0];
        const testWhole = doesSliceFit(edBodyEl, edAvailH, [...current, next], false);
        if (testWhole.fits) {
          // Never leave a lonely subheading at the bottom of a page without its body copy
          if (isSubheading(next) && queue.length > 1) {
            const withFollowing = doesSliceFit(edBodyEl, edAvailH, [...current, next, queue[1]], false);
            if (!withFollowing.fits) {
              const nextCuts = !isSubheading(queue[1]) && !isLinkInfoBlock(queue[1]) && !isBulletLine(queue[1])
                ? getSentenceCutOffsets(queue[1])
                : [];
              let fitHead: string | null = null;
              let fitTail: string | null = null;
              for (let c = nextCuts.length - 1; c >= 0; c--) {
                const h = queue[1].slice(0, nextCuts[c]).trim();
                const t = queue[1].slice(nextCuts[c]).trim();
                if (doesSliceFit(edBodyEl, edAvailH, [...current, next, h], false).fits) {
                  fitHead = h;
                  fitTail = t;
                  break;
                }
              }
              if (fitHead && fitTail) {
                current.push(next, fitHead);
                curH = doesSliceFit(edBodyEl, edAvailH, current, false).usedH;
                queue.splice(0, 2, fitTail);
                break;
              }
              if (current.length > 0) break;
            }
          }
          current.push(next);
          curH = testWhole.usedH;
          queue.shift();
        } else {
          const remainingPx = edAvailH - curH;
          if (remainingPx >= 76 && !isSubheading(next) && !isLinkInfoBlock(next) && !isBulletLine(next)) {
            const cuts = getSentenceCutOffsets(next);
            let bestIdx = -1;
            for (let c = cuts.length - 1; c >= 0; c--) {
              const head = next.slice(0, cuts[c]).trim();
              const res = doesSliceFit(edBodyEl, edAvailH, [...current, head], false);
              if (res.fits) {
                bestIdx = cuts[c];
                curH = res.usedH;
                break;
              }
            }
            if (bestIdx > 0) {
              current.push(next.slice(0, bestIdx).trim());
              queue[0] = next.slice(bestIdx).trim();
              break;
            }
          }
          if (current.length === 0) {
            current.push(next);
            curH = testWhole.usedH;
            queue.shift();
          }
          break;
        }
      }

      pages.push(current);
      pageHeights.push(curH);
    }

    // If the final page has only a tiny orphan sliver (< 30% full), gently pull 1 block from previous page
    // (keeping earlier pages 1..N-2 untouched at 100% fill!)
    if (pages.length >= 2) {
      const lastIdx = pages.length - 1;
      const lastRatio = pageHeights[lastIdx] / edAvailH;
      if (lastRatio < 0.30 && pages[lastIdx - 1].length >= 2) {
        const prev = [...pages[lastIdx - 1]];
        const last = [...pages[lastIdx]];
        const pulled = prev.pop()!;
        const candidateLast = [pulled, ...last];
        // Also pull preceding subheading if popping `pulled` left a lonely subheading at end of prev
        if (prev.length >= 1 && isSubheading(prev[prev.length - 1])) {
          candidateLast.unshift(prev.pop()!);
        }
        const fitLast = doesSliceFit(edBodyEl, edAvailH, candidateLast, false);
        if (prev.length >= 1 && fitLast.fits) {
          pages[lastIdx - 1] = prev;
          pages[lastIdx] = candidateLast;
          pageHeights[lastIdx] = fitLast.usedH;
        }
      }
    } else if (pages.length === 1 && pageHeights[0] / edAvailH < 0.30 && openerParagraphs.length >= 3) {
      const prev = [...openerParagraphs];
      const last = [...pages[0]];
      const pulled = prev.pop()!;
      const candidateLast = [pulled, ...last];
      if (prev.length >= 1 && isSubheading(prev[prev.length - 1])) {
        candidateLast.unshift(prev.pop()!);
      }
      const fitLast = doesSliceFit(edBodyEl, edAvailH, candidateLast, false);
      if (prev.length >= 1 && fitLast.fits) {
        openerParagraphs.length = 0;
        openerParagraphs.push(...prev);
        openerUsedH = doesSliceFit(openerBodyEl, openerAvailH, openerParagraphs, true).usedH;
        pages[0] = candidateLast;
        pageHeights[0] = fitLast.usedH;
      }
    }

    const lastFillRatio = pages.length > 0 ? pageHeights[pages.length - 1] / edAvailH : openerUsedH / openerAvailH;
    const lastEmptyPx = pages.length > 0 ? Math.max(0, edAvailH - pageHeights[pages.length - 1]) : 0;
    const openerEmptyPx = Math.max(0, openerAvailH - openerUsedH);

    return {
      preset,
      openerParagraphs,
      pages,
      lastFillRatio,
      lastEmptyPx,
      openerEmptyPx,
    };
  };

  let best = measureAvailableAndRun(TYPOGRAPHY_PRESETS.standard);

  // Case 1: Ultra-short article fits on opener alone (or opener + tiny spillover) with plenty of space -> use relaxed editorial sizing
  if (best.pages.length === 0 && best.openerEmptyPx > 120) {
    const relaxed = measureAvailableAndRun(TYPOGRAPHY_PRESETS.relaxed);
    if (relaxed.pages.length === 0) {
      best = relaxed;
    }
  } else if (best.pages.length >= 1 && best.lastFillRatio < 0.54) {
    // Case 2: Trailing editorial page is <54% full -> try compact preset to pull content onto previous page & fill pages fully
    const compact = measureAvailableAndRun(TYPOGRAPHY_PRESETS.compact);
    if (compact.pages.length < best.pages.length || compact.lastFillRatio > best.lastFillRatio + 0.12) {
      best = compact;
    }
  }

  document.body.removeChild(sandbox);
  return best;
}

// Keep helper stub intact cleanly below (measurement handled dynamically by measureAndPackIssue)
function isSubheading(text: string): boolean {
  return (
    text.length > 0 &&
    text.length <= 82 &&
    !text.endsWith(".") &&
    !text.endsWith("!") &&
    !text.endsWith("?") &&
    !text.startsWith("-") &&
    !text.startsWith("•") &&
    !text.startsWith('"') &&
    !text.startsWith("“") &&
    !text.startsWith("—")
  );
}

interface ActiveFlip {
  dir: "next" | "prev";
  fromIdx: number;
  toIdx: number;
}

export function MagazineFlipbookPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const isPremium = user?.tier === "premium";

  const stageRef = useRef<HTMLDivElement | null>(null);
  const touchStartX = useRef<number | null>(null);
  const flipTimerRef = useRef<number | null>(null);

  const issue = useMemo(() => {
    const numericId = Number(id);
    return magazineArticles.find((item) => item.id === numericId) ?? magazineArticles[0];
  }, [id]);

  const rawBlocks = useMemo(() => extractArticleBlocks(issue.content ?? ""), [issue.content]);

  const [metrics, setMetrics] = useState<SheetMetrics>(() =>
    typeof window !== "undefined"
      ? computeSheetMetrics(window.innerWidth, window.innerHeight)
      : { vw: 1280, vh: 800, isMobile: false, sheetW: 465, sheetH: 620 }
  );

  const [packed, setPacked] = useState<MeasuredPackResult>(() => ({
    preset: TYPOGRAPHY_PRESETS.standard,
    openerParagraphs: rawBlocks.slice(0, 3),
    pages: rawBlocks.length > 3 ? [rawBlocks.slice(3)] : [],
    lastFillRatio: 1,
    lastEmptyPx: 0,
    openerEmptyPx: 0,
  }));

  useLayoutEffect(() => {
    const res = measureAndPackIssue(rawBlocks, issue, metrics);
    setPacked(res);
  }, [rawBlocks, issue, metrics]);

  const pages = useMemo<FlipPageItem[]>(() => {
    const list: FlipPageItem[] = [];
    let pageNum = 1;

    list.push({
      pageNumber: pageNum++,
      kind: "cover",
      image: issue.image,
    });

    list.push({
      pageNumber: pageNum++,
      kind: "opener",
      paragraphs: packed.openerParagraphs,
      isStoryEnd: packed.pages.length === 0,
      emptyPx: packed.pages.length === 0 ? packed.openerEmptyPx : 0,
    });

    const topicPhotos = getTopicMatchedPhotos(issue);
    let topicIdx = 0;

    if (Array.isArray(issue.images) && issue.images.length > 1) {
      for (let i = 1; i < issue.images.length; i++) {
        list.push({
          pageNumber: pageNum++,
          kind: "image",
          image: issue.images[i],
        });
      }
    } else if (packed.pages.length >= 2 && topicPhotos.length > 0) {
      list.push({
        pageNumber: pageNum++,
        kind: "image",
        image: topicPhotos[topicIdx++ % topicPhotos.length],
        isTopicPhoto: true,
      });
    }

    packed.pages.forEach((ep, idx) => {
      const isLastEditorial = idx === packed.pages.length - 1;
      list.push({
        pageNumber: pageNum++,
        kind: "editorial",
        paragraphs: ep,
        isStoryEnd: isLastEditorial,
        emptyPx: isLastEditorial ? packed.lastEmptyPx : 0,
      });
      if (!isLastEditorial && (idx + 1) % 3 === 0 && topicIdx < topicPhotos.length) {
        list.push({
          pageNumber: pageNum++,
          kind: "image",
          image: topicPhotos[topicIdx++ % topicPhotos.length],
          isTopicPhoto: true,
        });
      }
    });

    list.push({
      pageNumber: pageNum++,
      kind: "back",
    });

    return list;
  }, [issue, packed]);

  const isMobile = metrics.isMobile;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [activeFlip, setActiveFlip] = useState<ActiveFlip | null>(null);
  const [zoom, setZoom] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showThumbnails, setShowThumbnails] = useState(false);
  const [showPaidModal, setShowPaidModal] = useState(false);
  const [isLeaving, setIsLeaving] = useState(false);

  const handleBackToEditions = () => {
    setIsLeaving(true);
    window.setTimeout(() => {
      navigate("/magazine");
    }, 180);
  };

  useEffect(() => {
    setCurrentIndex(0);
    setZoom(1);
    setActiveFlip(null);
    setShowThumbnails(false);
  }, [issue.id]);

  useEffect(() => {
    const onResize = () => setMetrics(computeSheetMetrics(window.innerWidth, window.innerHeight));
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  useEffect(() => {
    return () => {
      if (flipTimerRef.current) window.clearTimeout(flipTimerRef.current);
    };
  }, []);

  const spreads = useMemo(() => {
    const result: number[][] = [];
    if (pages.length === 0) return result;
    result.push([0]);
    for (let i = 1; i < pages.length; i += 2) {
      if (i + 1 < pages.length) {
        result.push([i, i + 1]);
      } else {
        result.push([i]);
      }
    }
    return result;
  }, [pages.length]);

  const maxIndex = isMobile ? Math.max(0, pages.length - 1) : Math.max(0, spreads.length - 1);

  const triggerFlip = useCallback(
    (nextIdx: number, dir: "next" | "prev") => {
      const clamped = Math.max(0, Math.min(maxIndex, nextIdx));
      if (clamped === currentIndex || activeFlip) return;

      if (Math.abs(clamped - currentIndex) === 1) {
        setActiveFlip({ dir, fromIdx: currentIndex, toIdx: clamped });
        flipTimerRef.current = window.setTimeout(() => {
          setCurrentIndex(clamped);
          setActiveFlip(null);
        }, 660);
      } else {
        setCurrentIndex(clamped);
      }
    },
    [currentIndex, maxIndex, activeFlip]
  );

  const goNext = useCallback(() => {
    if (currentIndex < maxIndex) triggerFlip(currentIndex + 1, "next");
  }, [currentIndex, maxIndex, triggerFlip]);

  const goPrev = useCallback(() => {
    if (currentIndex > 0) triggerFlip(currentIndex - 1, "prev");
  }, [currentIndex, triggerFlip]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") goNext();
      else if (e.key === "ArrowLeft") goPrev();
      else if (e.key === "+" || e.key === "=") setZoom((z) => Math.min(2, Number((z + 0.15).toFixed(2))));
      else if (e.key === "-") setZoom((z) => Math.max(0.75, Number((z - 0.15).toFixed(2))));
      else if (e.key === "0") setZoom(1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [goNext, goPrev]);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await (stageRef.current ?? document.documentElement).requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Fallback if fullscreen API is blocked
    }
  };

  const jumpToPage = (pageIdx: number) => {
    if (isMobile) {
      triggerFlip(pageIdx, pageIdx >= currentIndex ? "next" : "prev");
    } else {
      const spreadIdx = spreads.findIndex((pair) => pair.includes(pageIdx));
      if (spreadIdx !== -1) {
        triggerFlip(spreadIdx, spreadIdx >= currentIndex ? "next" : "prev");
      }
    }
    setShowThumbnails(false);
  };

  const displayIdx = activeFlip ? activeFlip.toIdx : currentIndex;
  const activeSpread = isMobile ? [displayIdx] : spreads[displayIdx] ?? [0];

  const pageStatusLabel = useMemo(() => {
    if (isMobile) {
      return displayIdx === 0
        ? `Cover · 1 of ${pages.length}`
        : `Page ${displayIdx + 1} of ${pages.length}`;
    }
    if (activeSpread.length === 1) {
      const p = activeSpread[0] + 1;
      return p === 1 ? `Cover · 1 of ${pages.length}` : `Back · ${p} of ${pages.length}`;
    }
    return `Pages ${activeSpread[0] + 1}–${activeSpread[1] + 1} of ${pages.length}`;
  }, [isMobile, displayIdx, activeSpread, pages.length]);

  const progressPct = maxIndex > 0 ? Math.round((displayIdx / maxIndex) * 100) : 100;

  const renderSheet = (pageIdx: number | undefined, side: "left" | "right" | "single") => {
    if (pageIdx === undefined) return <div className="h-full w-full bg-[#FAF9F7]" />;
    const item = pages[pageIdx];
    if (!item) return <div className="h-full w-full bg-[#FAF9F7]" />;

    const spineShadow =
      side === "left"
        ? "shadow-[inset_-18px_0_26px_-14px_rgba(0,0,0,0.2)]"
        : side === "right"
        ? "shadow-[inset_18px_0_26px_-14px_rgba(0,0,0,0.2)]"
        : "shadow-[inset_10px_0_20px_-12px_rgba(0,0,0,0.22)]";

    if (item.kind === "cover") {
      return (
        <div className={`relative h-full w-full overflow-hidden bg-[#141518] select-none ${spineShadow}`}>
          <img
            src={item.image}
            alt={issue.headline}
            draggable={false}
            className="block h-full w-full object-contain pointer-events-none"
          />
          {/* Glossy magazine cover spine crease & subtle light sheen */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-4 bg-gradient-to-r from-black/30 via-black/10 to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 left-3 w-px bg-white/30" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-black/10" />
        </div>
      );
    }

    if (item.kind === "image") {
      return (
        <div className={`relative flex h-full w-full flex-col bg-[#FAF9F7] p-4 sm:p-6 select-none ${spineShadow}`}>
          <div className="mb-2 flex items-center justify-between border-b border-gray-200 pb-1.5 text-[10px] font-bold uppercase tracking-widest text-gray-500">
            <span>The Pride Times</span>
            <span>{issue.editionLabel}</span>
          </div>
          <div className="flex-1 overflow-hidden bg-white">
            <img
              src={item.image}
              alt={issue.headline}
              draggable={false}
              className={`h-full w-full ${item.isTopicPhoto ? "object-cover" : "object-contain"} pointer-events-none`}
            />
          </div>
          <div className="mt-2 flex items-center justify-between text-[10px] text-gray-400">
            <span>{issue.category}</span>
            <span>{item.pageNumber}</span>
          </div>
        </div>
      );
    }

    if (item.kind === "opener") {
      return (
        <div className={`relative flex h-full w-full flex-col bg-[#FAF9F7] p-5 sm:p-6 select-none ${spineShadow}`}>
          <div className="flex items-center justify-between border-b-2 border-[#111111] pb-1.5">
            <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#ED1C24]">
              {issue.category} · Cover Feature
            </span>
            <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500">
              {issue.editionLabel}
            </span>
          </div>

          <h2 className="mt-2.5 font-serif text-[17px] font-bold leading-snug text-[#111111] sm:text-[19px]">
            {issue.headline}
          </h2>

          {issue.dek && (
            <p className="mt-1 text-[11.5px] font-medium leading-snug text-gray-600 sm:text-[12px]">
              {issue.dek}
            </p>
          )}

          <div className="mt-2 flex items-center justify-between border-y border-gray-200 py-1 text-[9.5px] font-semibold uppercase tracking-wider text-gray-500">
            <span>By {issue.author}</span>
            <span>{issue.readTime}</span>
          </div>

          {/* Opening story paragraphs fill the rest of Page 2 without internal scrolling */}
          <div className="mt-2.5 flex flex-1 min-h-0 flex-col justify-between overflow-hidden">
            <div
              className={`${packed.preset.openerGapClass} ${packed.preset.openerTextClass} text-gray-800`}
            >
              {item.paragraphs?.map((para, idx) =>
                renderEditorialBlock(para, idx, true, packed.preset)
              )}
            </div>

            {item.isStoryEnd && (item.emptyPx ?? 0) >= 92 && (
              <div className="mt-3 border-t border-[#E2DDD3] bg-[#F5F2EB] px-3 py-2 text-left">
                <div className="flex items-center justify-between text-[9px] font-extrabold uppercase tracking-[0.16em] text-[#ED1C24]">
                  <span>End of Feature</span>
                  <span className="text-gray-500">{issue.readTime}</span>
                </div>
                <p className="mt-0.5 truncate text-[10.5px] font-medium text-gray-600">
                  {issue.category} · Reported by {issue.author} · {issue.editionLabel}
                </p>
              </div>
            )}
          </div>

          <div className="mt-2 flex items-center justify-between border-t border-gray-200 pt-1.5 text-[10px] font-semibold text-gray-400">
            <span>www.thepridetime.com</span>
            <span>{item.pageNumber}</span>
          </div>
        </div>
      );
    }

    if (item.kind === "back") {
      return (
        <div className={`relative flex h-full w-full flex-col items-center justify-between bg-[#141414] p-8 text-center text-white select-none ${spineShadow}`}>
          <div className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#ED1C24]">
            The Pride Times
          </div>

          <div className="max-w-xs">
            <p className="font-serif text-2xl font-bold leading-tight">
              The Global Voice of Innovation, Leadership &amp; Success
            </p>
            <p className="mt-3 text-xs leading-relaxed text-gray-400">
              {issue.month} · {issue.category} Edition
            </p>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                if (flipTimerRef.current) window.clearTimeout(flipTimerRef.current);
                setActiveFlip(null);
                setCurrentIndex(0);
              }}
              className="relative z-20 mt-6 inline-flex cursor-pointer items-center gap-1.5 border border-white/25 px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-[#ED1C24] hover:bg-[#ED1C24]"
            >
              <RotateCcw size={13} />
              Back to Front Cover
            </button>
          </div>

          <div className="w-full border-t border-white/15 pt-3 text-[10px] text-gray-400">
            © 2026 The Pride Times · Protected Digital Issue · Page {item.pageNumber}
          </div>
        </div>
      );
    }

    return (
      <div className={`relative flex h-full w-full flex-col bg-[#FFFEFC] p-5 sm:p-6 select-none ${spineShadow}`}>
        <div className="mb-2.5 flex items-center justify-between border-b border-gray-200 pb-1.5 text-[9.5px] font-bold uppercase tracking-widest text-gray-400">
          <span className="truncate pr-2 text-[#111111]">{issue.category} Feature</span>
          <span>{issue.editionLabel}</span>
        </div>

        <div className="flex flex-1 min-h-0 flex-col justify-between overflow-hidden">
          <div
            className={`${packed.preset.editorialGapClass} ${packed.preset.editorialTextClass} text-gray-800`}
          >
            {item.paragraphs?.map((para, idx) =>
              renderEditorialBlock(para, idx, false, packed.preset)
            )}
          </div>

          {item.isStoryEnd && (item.emptyPx ?? 0) >= 105 && (
            <div className="mt-3 border border-[#E2DDD3] border-l-[3px] border-l-[#ED1C24] bg-[#F5F2EB] px-3.5 py-2.5 text-left">
              <div className="flex items-center justify-between text-[9.5px] font-extrabold uppercase tracking-[0.16em] text-[#ED1C24]">
                <span>End of Cover Feature</span>
                <span className="text-gray-500">{issue.editionLabel}</span>
              </div>
              <p className="mt-1 text-[11px] leading-snug text-gray-700">
                <span className="font-semibold text-[#111111]">{issue.category}</span> · Written by{" "}
                <span className="font-medium text-[#111111]">{issue.author}</span> · Continue to the back cover or browse all editions.
              </p>
            </div>
          )}
        </div>

        <div className="mt-2 flex items-center justify-between border-t border-gray-200 pt-1.5 text-[10px] font-semibold text-gray-400">
          <span>The Pride Times</span>
          <span>{item.pageNumber}</span>
        </div>
      </div>
    );
  };

  const renderDesktopBook = () => {
    const fromSpread = activeFlip ? spreads[activeFlip.fromIdx] : spreads[currentIndex];
    const toSpread = activeFlip ? spreads[activeFlip.toIdx] : spreads[currentIndex];

    // Resting on Front Cover or single Back Cover -> container hugs cover's exact natural aspect ratio (0 cropping, 0 white bars)
    if (!activeFlip && fromSpread.length === 1) {
      const onlyPage = fromSpread[0];
      const isFront = onlyPage === 0;
      if (isFront) {
        return (
          <div
            onClick={goNext}
            title="Click to open magazine"
            className="group relative inline-flex w-fit cursor-pointer bg-[#141518] ring-1 ring-white/10 shadow-[0_32px_70px_-12px_rgba(0,0,0,0.85),2px_0_0_#EAE6DE,4px_0_0_#CFC9BC] transition-all duration-300 hover:-translate-y-0.5"
            style={{ height: metrics.sheetH, transformStyle: "preserve-3d" }}
          >
            <img
              src={issue.image}
              alt={issue.headline}
              draggable={false}
              className="block h-full w-auto max-w-[88vw] object-contain pointer-events-none"
            />
            <div className="pointer-events-none absolute inset-y-0 left-0 w-4 bg-gradient-to-r from-black/30 via-black/10 to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 left-3 w-px bg-white/30" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-black/10" />
            <div className="pointer-events-none absolute bottom-0 right-0 h-10 w-10 bg-gradient-to-tl from-black/20 via-white/30 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          </div>
        );
      }
      return (
        <div
          onClick={goPrev}
          title="Click to turn back"
          className="group relative cursor-pointer bg-[#141518] ring-1 ring-white/10 shadow-[0_32px_70px_-12px_rgba(0,0,0,0.85),-2px_0_0_#EAE6DE,-4px_0_0_#CFC9BC] transition-all duration-300 hover:-translate-y-0.5"
          style={{ width: metrics.sheetW, height: metrics.sheetH, transformStyle: "preserve-3d" }}
        >
          {renderSheet(onlyPage, "single")}
          <div className="pointer-events-none absolute bottom-0 left-0 h-10 w-10 bg-gradient-to-tr from-black/20 via-white/30 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        </div>
      );
    }

    // Opening Front Cover -> [1, 2] OR Closing [1, 2] -> Front Cover:
    // True 3D hinged cover flip on the 2-page stage (tabletop on left, Page 3 underneath on right)
    const isOpeningFront =
      activeFlip?.dir === "next" && activeFlip.fromIdx === 0 && fromSpread.length === 1;
    const isClosingFront =
      activeFlip?.dir === "prev" && activeFlip.toIdx === 0 && toSpread.length === 1;

    if (isOpeningFront || isClosingFront) {
      const rightUnderPage = isOpeningFront ? toSpread[1] : fromSpread[1];
      const leafFrontPage = isOpeningFront ? 0 : fromSpread[0];
      const leafBackPage = isOpeningFront ? toSpread[0] : 0;

      return (
        <div
          className="relative flex"
          style={{
            width: metrics.sheetW * 2,
            height: metrics.sheetH,
            transformStyle: "preserve-3d",
            perspective: "2400px",
          }}
        >
          {/* Left side is empty studio backdrop while cover opens/closes */}
          <div className="h-full w-1/2 bg-transparent" />

          {/* Right side shows Page 3 underneath */}
          <div className="h-full w-1/2 bg-[#FAF9F7] shadow-[0_24px_60px_rgba(0,0,0,0.6),2px_0_0_#EAE6DE,4px_0_0_#D2CCC0]">
            {renderSheet(rightUnderPage, "right")}
          </div>

          {/* 3D Hinged Front Cover flipping from right to left (or left to right) */}
          <div
            className={`pointer-events-none absolute inset-y-0 z-30 w-1/2 will-change-transform ${
              isOpeningFront
                ? "right-0 origin-left animate-[leafTurnNext_0.65s_cubic-bezier(0.45,0.05,0.25,1)_forwards]"
                : "left-0 origin-right animate-[leafTurnPrev_0.65s_cubic-bezier(0.45,0.05,0.25,1)_forwards]"
            }`}
            style={{ transformStyle: "preserve-3d" }}
          >
            <div className="absolute inset-0 h-full w-full shadow-2xl" style={{ backfaceVisibility: "hidden" }}>
              {renderSheet(leafFrontPage, isOpeningFront ? "right" : "left")}
              <div className="pointer-events-none absolute inset-0 animate-[leafSheen_0.65s_ease-in-out_forwards]" />
            </div>
            <div
              className="absolute inset-0 h-full w-full shadow-2xl"
              style={{
                backfaceVisibility: "hidden",
                transform: isOpeningFront ? "rotateY(180deg)" : "rotateY(-180deg)",
              }}
            >
              {renderSheet(leafBackPage, isOpeningFront ? "left" : "right")}
              <div className="pointer-events-none absolute inset-0 animate-[leafSheen_0.65s_ease-in-out_forwards]" />
            </div>
          </div>
        </div>
      );
    }

    // Closing to / Opening from single Back Cover (last spread has 1 page)
    const isClosingBack =
      activeFlip?.dir === "next" && toSpread.length === 1 && activeFlip.toIdx === spreads.length - 1;
    const isOpeningFromBack =
      activeFlip?.dir === "prev" && fromSpread.length === 1 && activeFlip.fromIdx === spreads.length - 1;

    if (isClosingBack || isOpeningFromBack) {
      const leftUnderPage = isClosingBack ? fromSpread[0] : toSpread[0];
      const leafFrontPage = isClosingBack ? fromSpread[1] : fromSpread[0];
      const leafBackPage = isClosingBack ? toSpread[0] : toSpread[1];

      return (
        <div
          className="relative flex"
          style={{
            width: metrics.sheetW * 2,
            height: metrics.sheetH,
            transformStyle: "preserve-3d",
            perspective: "2400px",
          }}
        >
          <div className="h-full w-1/2 bg-[#FAF9F7] shadow-[0_24px_60px_rgba(0,0,0,0.6),-2px_0_0_#EAE6DE,-4px_0_0_#D2CCC0]">
            {renderSheet(leftUnderPage, "left")}
          </div>
          <div className="h-full w-1/2 bg-transparent" />

          <div
            className={`pointer-events-none absolute inset-y-0 z-30 w-1/2 will-change-transform ${
              isClosingBack
                ? "right-0 origin-left animate-[leafTurnNext_0.65s_cubic-bezier(0.45,0.05,0.25,1)_forwards]"
                : "left-0 origin-right animate-[leafTurnPrev_0.65s_cubic-bezier(0.45,0.05,0.25,1)_forwards]"
            }`}
            style={{ transformStyle: "preserve-3d" }}
          >
            <div className="absolute inset-0 h-full w-full shadow-2xl" style={{ backfaceVisibility: "hidden" }}>
              {renderSheet(leafFrontPage, isClosingBack ? "right" : "left")}
            </div>
            <div
              className="absolute inset-0 h-full w-full shadow-2xl"
              style={{
                backfaceVisibility: "hidden",
                transform: isClosingBack ? "rotateY(180deg)" : "rotateY(-180deg)",
              }}
            >
              {renderSheet(leafBackPage, isClosingBack ? "left" : "right")}
            </div>
          </div>
        </div>
      );
    }

    // Standard 2-page interior spread with true 3D hinged leaf turn
    const baseLeft = activeFlip
      ? activeFlip.dir === "next"
        ? fromSpread[0]
        : toSpread[0]
      : fromSpread[0];

    const baseRight = activeFlip
      ? activeFlip.dir === "next"
        ? toSpread[1]
        : fromSpread[1]
      : fromSpread[1];

    const flipFrontPage = activeFlip
      ? activeFlip.dir === "next"
        ? fromSpread[1]
        : fromSpread[0]
      : undefined;

    const flipBackPage = activeFlip
      ? activeFlip.dir === "next"
        ? toSpread[0]
        : toSpread[1]
      : undefined;

    return (
      <div
        className="relative flex bg-[#FAF9F7] ring-1 ring-white/10 shadow-[0_34px_85px_-14px_rgba(0,0,0,0.85),-2px_0_0_#EAE6DE,2px_0_0_#EAE6DE,-4px_0_0_#CFC9BC,4px_0_0_#CFC9BC]"
        style={{
          width: metrics.sheetW * 2,
          height: metrics.sheetH,
          transformStyle: "preserve-3d",
          perspective: "2400px",
        }}
      >
        <div
          onClick={goPrev}
          className="h-full w-1/2 cursor-pointer border-r border-black/15 bg-[#FAF9F7]"
          title="Previous page"
        >
          {renderSheet(baseLeft, "left")}
        </div>

        <div
          onClick={goNext}
          className="h-full w-1/2 cursor-pointer bg-[#FAF9F7]"
          title="Next page"
        >
          {renderSheet(baseRight, "right")}
        </div>

        {/* Realistic Multi-Stop Book Spine Crease & Paper Curvature */}
        <div className="pointer-events-none absolute inset-y-0 left-1/2 z-20 w-10 -translate-x-1/2 bg-gradient-to-r from-transparent via-black/30 to-transparent opacity-65" />
        <div className="pointer-events-none absolute inset-y-0 left-1/2 z-20 w-px -translate-x-1/2 bg-black/35" />

        {/* 3D Hinged Turning Page Leaf */}
        {activeFlip && (
          <div
            className={`pointer-events-none absolute inset-y-0 z-30 w-1/2 will-change-transform ${
              activeFlip.dir === "next"
                ? "right-0 origin-left animate-[leafTurnNext_0.65s_cubic-bezier(0.45,0.05,0.25,1)_forwards]"
                : "left-0 origin-right animate-[leafTurnPrev_0.65s_cubic-bezier(0.45,0.05,0.25,1)_forwards]"
            }`}
            style={{ transformStyle: "preserve-3d" }}
          >
            <div
              className="absolute inset-0 h-full w-full shadow-2xl"
              style={{ backfaceVisibility: "hidden" }}
            >
              {renderSheet(flipFrontPage, activeFlip.dir === "next" ? "right" : "left")}
              <div className="pointer-events-none absolute inset-0 animate-[leafSheen_0.65s_ease-in-out_forwards]" />
            </div>

            <div
              className="absolute inset-0 h-full w-full shadow-2xl"
              style={{
                backfaceVisibility: "hidden",
                transform: activeFlip.dir === "next" ? "rotateY(180deg)" : "rotateY(-180deg)",
              }}
            >
              {renderSheet(flipBackPage, activeFlip.dir === "next" ? "left" : "right")}
              <div className="pointer-events-none absolute inset-0 animate-[leafSheen_0.65s_ease-in-out_forwards]" />
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderMobileBook = () => {
    const underIdx = activeFlip ? activeFlip.toIdx : currentIndex;
    const topIdx = activeFlip ? activeFlip.fromIdx : currentIndex;

    if (!activeFlip && underIdx === 0) {
      return (
        <div
          onClick={goNext}
          className="relative inline-flex max-h-[72vh] w-fit max-w-[88vw] cursor-pointer bg-[#141518] shadow-[0_22px_55px_rgba(0,0,0,0.6),2px_0_0_#EAE6DE,4px_0_0_#D2CCC0]"
          style={{ transformStyle: "preserve-3d", perspective: "2000px" }}
        >
          <img
            src={issue.image}
            alt={issue.headline}
            draggable={false}
            className="block max-h-[72vh] w-auto max-w-[88vw] object-contain pointer-events-none"
          />
          <div className="pointer-events-none absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-black/25 via-black/5 to-transparent" />
        </div>
      );
    }

    return (
      <div
        className="relative bg-[#141518] shadow-[0_22px_55px_rgba(0,0,0,0.6),2px_0_0_#EAE6DE,4px_0_0_#D2CCC0]"
        style={{
          width: metrics.sheetW,
          height: metrics.sheetH,
          transformStyle: "preserve-3d",
          perspective: "2000px",
        }}
      >
        <div className="absolute inset-0 h-full w-full">
          {renderSheet(underIdx, "single")}
        </div>

        {activeFlip && (
          <div
            className={`pointer-events-none absolute inset-0 z-20 h-full w-full origin-left ${
              activeFlip.dir === "next"
                ? "animate-[mobileLeafNext_0.54s_cubic-bezier(0.645,0.045,0.355,1)_forwards]"
                : "animate-[mobileLeafPrev_0.54s_cubic-bezier(0.645,0.045,0.355,1)_forwards]"
            }`}
            style={{ backfaceVisibility: "hidden" }}
          >
            {renderSheet(topIdx, "single")}
          </div>
        )}
      </div>
    );
  };

  return (
    <div
      ref={stageRef}
      onContextMenu={(e) => e.preventDefault()}
      className={`flex min-h-screen flex-col text-white select-none antialiased transition-opacity duration-200 ${
        isLeaving ? "opacity-0" : "opacity-100 animate-[stageFadeIn_0.32s_ease-out]"
      }`}
      style={{
        background: "radial-gradient(circle at 50% 45%, #272930 0%, #16171B 68%, #0E0F12 100%)",
      }}
    >
      {/* Clean Editorial Top Masthead */}
      <header className="z-30 flex items-center justify-between gap-4 border-b border-white/10 bg-[#111214] px-4 py-3 sm:px-7">
        <div className="flex min-w-0 items-center gap-4">
          <button
            type="button"
            onClick={handleBackToEditions}
            className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold tracking-wide text-gray-300 transition-colors hover:text-white"
          >
            <ArrowLeft size={15} />
            <span>Editions</span>
          </button>

          <span className="h-4 w-px bg-white/15" />

          <div className="hidden shrink-0 font-serif text-sm font-bold tracking-tight text-white sm:block">
            THE PRIDE <span className="text-[#ED1C24]">TIMES</span>
          </div>

          <div className="min-w-0 truncate text-xs text-gray-400">
            <span className="font-semibold text-gray-200">{issue.headline}</span>
            <span className="mx-2 hidden text-gray-600 md:inline">·</span>
            <span className="hidden text-[11px] uppercase tracking-wider text-gray-400 md:inline">
              {issue.month}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShowPaidModal(true)}
          className="inline-flex shrink-0 items-center gap-1.5 border border-white/25 bg-transparent px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-white transition-colors hover:border-[#ED1C24] hover:bg-[#ED1C24]"
        >
          <Lock size={12} />
          <span className="hidden sm:inline">PDF Edition</span>
          <span className="sm:hidden">PDF</span>
        </button>
      </header>

      {/* Main 3D Flipbook Stage */}
      <main
        className={`relative flex flex-1 items-center justify-center px-3 py-5 sm:px-12 ${
          zoom > 1 ? "overflow-auto" : "overflow-hidden"
        }`}
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current === null) return;
          const delta = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
          touchStartX.current = null;
          if (Math.abs(delta) > 45) {
            if (delta < 0) goNext();
            else goPrev();
          }
        }}
      >
        <button
          type="button"
          onClick={goPrev}
          disabled={currentIndex === 0 || Boolean(activeFlip)}
          aria-label="Previous page"
          className="fixed left-2 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-white/15 bg-[#111214]/85 text-white transition-colors hover:border-[#ED1C24] hover:bg-[#ED1C24] disabled:cursor-not-allowed disabled:opacity-20 sm:left-5 sm:h-11 sm:w-11"
        >
          <ChevronLeft size={20} />
        </button>

        <div
          className="relative flex items-center justify-center transition-transform duration-200 ease-out animate-[bookRiseIn_0.44s_cubic-bezier(0.22,1,0.36,1)]"
          style={{
            transform: `scale(${zoom})`,
            transformOrigin: "center center",
          }}
        >
          {isMobile ? renderMobileBook() : renderDesktopBook()}
        </div>

        <button
          type="button"
          onClick={goNext}
          disabled={currentIndex >= maxIndex || Boolean(activeFlip)}
          aria-label="Next page"
          className="fixed right-2 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-white/15 bg-[#111214]/85 text-white transition-colors hover:border-[#ED1C24] hover:bg-[#ED1C24] disabled:cursor-not-allowed disabled:opacity-20 sm:right-5 sm:h-11 sm:w-11"
        >
          <ChevronRight size={20} />
        </button>
      </main>

      {/* Thumbnail Strip */}
      {showThumbnails && (
        <div className="z-30 border-t border-white/10 bg-[#111214] px-4 py-3">
          <div className="mx-auto flex max-w-5xl gap-2.5 overflow-x-auto pb-1">
            {pages.map((p, idx) => {
              const isSelected = activeSpread.includes(idx);
              return (
                <button
                  key={p.pageNumber}
                  type="button"
                  onClick={() => jumpToPage(idx)}
                  className={`flex h-20 w-16 shrink-0 flex-col items-center justify-center border text-[10px] font-bold transition-colors ${
                    isSelected
                      ? "border-[#ED1C24] bg-[#ED1C24]/15 text-white"
                      : "border-white/15 bg-white/5 text-gray-300 hover:border-white/40"
                  }`}
                >
                  {p.image ? (
                    <img
                      src={p.image}
                      alt={`Page ${p.pageNumber}`}
                      draggable={false}
                      className="h-14 w-12 object-cover pointer-events-none"
                    />
                  ) : (
                    <span className="px-1 text-center uppercase">
                      {p.kind === "opener" ? "Story" : p.kind === "back" ? "Back" : `Pg ${p.pageNumber}`}
                    </span>
                  )}
                  <span className="mt-0.5 text-[9px] text-gray-400">{p.pageNumber}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Minimal Floating Editorial Control Bar */}
      <footer className="z-30 pb-4 pt-1 px-4">
        <div className="mx-auto flex max-w-2xl flex-col overflow-hidden border border-white/15 bg-[#111214] shadow-2xl">
          <div className="h-[2px] w-full bg-white/10">
            <div
              className="h-full bg-[#ED1C24] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                disabled={currentIndex === 0 || Boolean(activeFlip)}
                title="Previous page"
                className="p-1 text-gray-300 transition-colors hover:text-white disabled:opacity-30"
              >
                <ChevronLeft size={17} />
              </button>

              <span className="min-w-[110px] text-center font-mono text-[11px] font-medium tracking-tight text-gray-200">
                {pageStatusLabel}
              </span>

              <button
                type="button"
                onClick={goNext}
                disabled={currentIndex >= maxIndex || Boolean(activeFlip)}
                title="Next page"
                className="p-1 text-gray-300 transition-colors hover:text-white disabled:opacity-30"
              >
                <ChevronRight size={17} />
              </button>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(0.75, Number((z - 0.15).toFixed(2))))}
                title="Zoom out"
                className="p-1.5 text-gray-300 transition-colors hover:text-white"
              >
                <ZoomOut size={15} />
              </button>
              <button
                type="button"
                onClick={() => setZoom(1)}
                title="Reset zoom"
                className="min-w-[44px] text-center font-mono text-[11px] text-gray-300 hover:text-white"
              >
                {Math.round(zoom * 100)}%
              </button>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(2, Number((z + 0.15).toFixed(2))))}
                title="Zoom in"
                className="p-1.5 text-gray-300 transition-colors hover:text-white"
              >
                <ZoomIn size={15} />
              </button>

              <span className="mx-1 h-3.5 w-px bg-white/15" />

              <button
                type="button"
                onClick={() => setShowThumbnails((s) => !s)}
                title="All pages"
                className={`p-1.5 transition-colors ${
                  showThumbnails ? "text-[#ED1C24]" : "text-gray-300 hover:text-white"
                }`}
              >
                <LayoutGrid size={15} />
              </button>

              <button
                type="button"
                onClick={toggleFullscreen}
                title={isFullscreen ? "Exit fullscreen" : "Fullscreen"}
                className="p-1.5 text-gray-300 transition-colors hover:text-white"
              >
                {isFullscreen ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Paid PDF Lock Modal */}
      {showPaidModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="relative w-full max-w-md border border-white/15 bg-[#141518] p-6 text-white shadow-2xl">
            <button
              type="button"
              onClick={() => setShowPaidModal(false)}
              aria-label="Close"
              className="absolute right-4 top-4 p-1 text-gray-400 hover:text-white"
            >
              <X size={18} />
            </button>

            <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-[#ED1C24]">
              <Lock size={14} />
              <span>Protected Digital Issue</span>
            </div>

            <h2 className="mt-3 font-serif text-xl font-bold">
              PDF Download Requires Paid Access
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-gray-300">
              This interactive flipbook is open for online reading. Offline PDF downloads are locked and reserved for paid Pride Times subscribers.
            </p>

            {isPremium ? (
              <div className="mt-4 border-l-2 border-emerald-500 bg-white/5 p-3 text-xs text-emerald-200">
                Your Paid Membership is active. Contact editorial support or use your subscriber portal for licensed print-ready PDF copies.
              </div>
            ) : (
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <Link
                  to="/premium"
                  className="inline-flex flex-1 items-center justify-center bg-[#ED1C24] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#c8161d]"
                >
                  Unlock Paid PDF
                </Link>
                <button
                  type="button"
                  onClick={() => setShowPaidModal(false)}
                  className="border border-white/20 px-4 py-2.5 text-xs font-semibold text-gray-300 hover:bg-white/10"
                >
                  Keep Reading
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      <style>{`
        @keyframes stageFadeIn {
          0% { opacity: 0; }
          100% { opacity: 1; }
        }
        @keyframes bookRiseIn {
          0% { opacity: 0; transform: translateY(14px) scale(0.95); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes leafTurnNext {
          0% { transform: translateZ(0) rotateY(0deg); }
          50% { transform: translateZ(0) rotateY(-90deg); }
          100% { transform: translateZ(0) rotateY(-180deg); }
        }
        @keyframes leafTurnPrev {
          0% { transform: translateZ(0) rotateY(0deg); }
          50% { transform: translateZ(0) rotateY(90deg); }
          100% { transform: translateZ(0) rotateY(180deg); }
        }
        @keyframes leafSheen {
          0% { background: linear-gradient(to left, rgba(0,0,0,0.08), transparent 40%); }
          50% { background: linear-gradient(to left, rgba(255,255,255,0.22), rgba(0,0,0,0.14) 55%, transparent); }
          100% { background: linear-gradient(to right, rgba(0,0,0,0.06), transparent 40%); }
        }
        @keyframes mobileLeafNext {
          0% { transform: rotateY(0deg); opacity: 1; }
          100% { transform: rotateY(-115deg); opacity: 0; }
        }
        @keyframes mobileLeafPrev {
          0% { transform: rotateY(-115deg); opacity: 0; }
          100% { transform: rotateY(0deg); opacity: 1; }
        }
      `}</style>
    </div>
  );
}

export default MagazineFlipbookPage;
