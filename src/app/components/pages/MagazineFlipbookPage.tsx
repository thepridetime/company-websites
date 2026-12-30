import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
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
import {
  UnifiedSpreadView,
  isBulletLine,
  isLinkInfoBlock,
  isSubheading,
  pickCategoryPhoto,
  pickIssueDesignTheme,
  renderEditorialBlock,
  type EditorialDesignTheme,
  type MagazineIssueLike,
  type UnifiedSpreadData,
  type UnifiedSpreadKind,
} from "./magazineSpreadLayouts";

interface FlipPageItem {
  pageNumber: number;
  kind: "cover" | "image" | "unified-half" | "mobile-text" | "back";
  image?: string;
  paragraphs?: string[];
  isOpener?: boolean;
  unifiedSpread?: UnifiedSpreadData;
  halfSide?: "left" | "right";
}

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
    const maxMobH = Math.max(360, Math.round(vh * 0.74));
    if (sheetH > maxMobH) {
      sheetH = maxMobH;
      sheetW = Math.round(sheetH * 0.75);
    }
    return { vw, vh, isMobile: true, sheetW, sheetH };
  }

  // Big, commanding desktop magazine spread (~1064 x 710 on standard 1080p screens)
  const maxSpreadW = Math.max(600, vw - 116);
  const maxDeskH = Math.min(Math.round(vh * 0.80), 710);
  const widthCapH = Math.floor((maxSpreadW / 2) * (4 / 3));
  const sheetH = Math.max(440, Math.min(maxDeskH, widthCapH));
  const sheetW = Math.round(sheetH * 0.75);
  return { vw, vh, isMobile: false, sheetW, sheetH };
}

function blockToMeasureHtml(para: string, theme: EditorialDesignTheme, applyDropcap = false): string {
  const esc = (s: string) =>
    s
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  if (isSubheading(para)) {
    return `<h3 class="mt-1 flex items-baseline gap-2 border-l-2 ${theme.accentBorder} pl-2.5 pt-0.5 font-serif text-[13px] font-bold leading-snug text-[#111111]"><span class="font-mono text-[9.5px] font-extrabold tracking-widest ${theme.accentText}">01</span><span>${esc(para)}</span></h3>`;
  }

  if (isLinkInfoBlock(para)) {
    const segments = para
      .split(/\s*\|\s*|\n+/)
      .map((s) => s.trim())
      .filter(Boolean);
    const segHtml = segments
      .map((seg) => `<span class="inline-flex items-center gap-1 font-medium">${esc(seg)}</span>`)
      .join("");
    return `<div class="mt-2 border border-[#E2DDD3] border-l-[3px] ${theme.accentBorder} ${theme.calloutBg} px-3.5 py-2.5 text-left">
      <div class="mb-1.5 flex items-center gap-1.5 text-[9.5px] font-extrabold uppercase tracking-[0.16em] ${theme.accentText}"><span>Featured Profile &amp; Links</span></div>
      <div class="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[11px] text-gray-800">${segHtml}</div>
    </div>`;
  }

  if (isBulletLine(para)) {
    const clean = para.replace(/^(?:[-•*]|\d+\.)\s+/, "");
    return `<p class="relative pl-3.5 text-left"><span class="absolute left-0 top-0 text-[9px] ${theme.accentText}">●</span>${esc(clean)}</p>`;
  }

  return `<p class="text-left indent-3 ${applyDropcap ? `!indent-0 ${theme.dropcapClass}` : ""}">${esc(para)}</p>`;
}

function measureAndPackUnifiedSpreads(
  rawBlocks: string[],
  issue: MagazineIssueLike,
  metrics: SheetMetrics
): UnifiedSpreadData[] {
  if (typeof document === "undefined" || rawBlocks.length === 0) {
    return [
      {
        kind: "opener-classic",
        spreadNumber: 1,
        leftPageNumber: 2,
        rightPageNumber: 3,
        columns: [rawBlocks.slice(0, 3), rawBlocks.slice(3, 6)],
        photos: [pickCategoryPhoto(issue.category, 0), pickCategoryPhoto(issue.category, 1)],
        highlights: rawBlocks.filter(isSubheading).slice(0, 4),
        isLastSpread: true,
      },
    ];
  }

  const esc = (s: string) =>
    s
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  const spreadW = metrics.sheetW * 2;
  const spreadH = metrics.sheetH;
  const theme = pickIssueDesignTheme(issue.category);
  const allHighlights = rawBlocks.filter(isSubheading);

  const sandbox = document.createElement("div");
  sandbox.style.position = "fixed";
  sandbox.style.left = "-99999px";
  sandbox.style.top = "0";
  sandbox.style.width = `${spreadW}px`;
  sandbox.style.height = `${spreadH}px`;
  sandbox.style.visibility = "hidden";
  sandbox.style.pointerEvents = "none";
  sandbox.style.zIndex = "-1";
  document.body.appendChild(sandbox);

  try {
  const createColumnsForKind = (kind: UnifiedSpreadKind): { colEls: HTMLElement[]; avails: number[] } => {
    if (kind === "opener-classic") {
      sandbox.innerHTML = `
        <div style="width:${spreadW}px;height:${spreadH}px" class="relative flex flex-col ${theme.paperBg} px-7 py-5">
          <div class="flex items-center gap-3 pb-1.5"><span class="${theme.pillBg} px-2.5 py-0.5 text-[9.5px] font-extrabold uppercase text-white">Cover Story</span></div>
          <div class="mt-1 grid flex-1 min-h-0 grid-cols-2 gap-12 overflow-hidden">
            <div class="flex min-h-0 flex-col overflow-hidden">
              <div class="text-[9.5px] font-bold uppercase tracking-[0.14em] text-gray-500">By ${esc(issue.author)} · ${esc(issue.readTime)}</div>
              <h2 class="mt-1 font-serif text-[23px] font-bold leading-[1.12] text-[#111111]">${esc(issue.headline)}</h2>
              ${issue.dek ? `<p class="mt-1.5 border-b border-gray-200 pb-2 text-[12px] font-medium leading-snug text-gray-600">${esc(issue.dek)}</p>` : ""}
              <div class="mt-2.5 grid flex-1 min-h-0 grid-cols-2 gap-4 overflow-hidden">
                <div class="__col_outer min-h-0 overflow-hidden"><div class="__col_inner space-y-2.5 text-[12px] leading-[1.64] text-gray-800"></div></div>
                <div class="__col_outer min-h-0 overflow-hidden"><div class="__col_inner space-y-2.5 text-[12px] leading-[1.64] text-gray-800"></div></div>
              </div>
            </div>
            <div></div>
          </div>
          <div class="mt-2 border-t pt-1.5 text-[9.5px]">Folio</div>
        </div>`;
    } else if (kind === "panoramic-3col") {
      sandbox.innerHTML = `
        <div style="width:${spreadW}px;height:${spreadH}px" class="relative flex flex-col ${theme.paperBg} px-7 py-5">
          <div class="flex items-center gap-3 pb-1.5"><span class="px-2.5 py-0.5 text-[9.5px]">Rubric</span></div>
          <div class="mt-1 h-[38%] w-full shrink-0 bg-gray-200"></div>
          <div class="mt-3 grid flex-1 min-h-0 grid-cols-[1fr_1fr_1fr_0.92fr] gap-5 overflow-hidden">
            <div class="__col_outer min-h-0 overflow-hidden">
              <p class="mb-2 border-b border-gray-200 pb-1.5 text-[10px] italic leading-snug text-gray-500">Editorial panorama perspective across featured regions.</p>
              <div class="__col_inner space-y-2.5 text-[12px] leading-[1.64] text-gray-800"></div>
            </div>
            <div class="__col_outer min-h-0 overflow-hidden"><div class="__col_inner space-y-2.5 text-[12px] leading-[1.64] text-gray-800"></div></div>
            <div class="__col_outer min-h-0 overflow-hidden"><div class="__col_inner space-y-2.5 text-[12px] leading-[1.64] text-gray-800"></div></div>
            <div></div>
          </div>
          <div class="mt-2 border-t pt-1.5 text-[9.5px]">Folio</div>
        </div>`;
    } else if (kind === "bento-3col") {
      sandbox.innerHTML = `
        <div style="width:${spreadW}px;height:${spreadH}px" class="relative flex flex-col ${theme.paperBg} px-7 py-5">
          <div class="flex items-center gap-3 pb-1.5"><span class="px-2.5 py-0.5 text-[9.5px]">Rubric</span></div>
          <div class="mt-1 h-[43%] w-full shrink-0 bg-gray-200"></div>
          <div class="mt-3 grid flex-1 min-h-0 grid-cols-[1fr_1fr_1fr_0.75fr] gap-5 overflow-hidden">
            <div class="__col_outer min-h-0 overflow-hidden"><div class="__col_inner space-y-2.5 text-[12px] leading-[1.64] text-gray-800"></div></div>
            <div class="__col_outer min-h-0 overflow-hidden"><div class="__col_inner space-y-2.5 text-[12px] leading-[1.64] text-gray-800"></div></div>
            <div class="__col_outer min-h-0 overflow-hidden"><div class="__col_inner space-y-2.5 text-[12px] leading-[1.64] text-gray-800"></div></div>
            <div></div>
          </div>
          <div class="mt-2 border-t pt-1.5 text-[9.5px]">Folio</div>
        </div>`;
    } else if (kind === "portrait-left-guide") {
      sandbox.innerHTML = `
        <div style="width:${spreadW}px;height:${spreadH}px" class="relative flex flex-col ${theme.paperBg}">
          <div class="grid flex-1 min-h-0 grid-cols-2 overflow-hidden">
            <div></div>
            <div class="flex min-h-0 flex-col justify-between px-6 py-5 overflow-hidden">
              <div class="pb-1.5 text-[10px]">Header</div>
              <div class="grid flex-1 min-h-0 grid-cols-[1.05fr_0.95fr] gap-4 overflow-hidden py-2">
                <div class="__col_outer min-h-0 overflow-hidden"><div class="__col_inner space-y-2.5 text-[12px] leading-[1.64] text-gray-800"></div></div>
                <div></div>
              </div>
              <div class="border-t pt-1.5 text-[9.5px]">Folio</div>
            </div>
          </div>
        </div>`;
    } else if (kind === "monochrome-split") {
      sandbox.innerHTML = `
        <div style="width:${spreadW}px;height:${spreadH}px" class="relative flex flex-col ${theme.paperBg}">
          <div class="grid flex-1 min-h-0 grid-cols-2 overflow-hidden">
            <div></div>
            <div class="flex min-h-0 flex-col justify-between px-6 py-5 overflow-hidden">
              <div class="pb-2 text-[10px]">Header</div>
              <div class="mb-3 h-[145px] shrink-0 bg-gray-200"></div>
              <div class="grid flex-1 min-h-0 grid-cols-[1.4fr_0.95fr] gap-4 overflow-hidden">
                <div class="__col_outer min-h-0 overflow-hidden"><div class="__col_inner space-y-2.5 text-[12px] leading-[1.64] text-gray-800"></div></div>
                <div></div>
              </div>
              <div class="mt-2 border-t pt-1.5 text-[9.5px]">Folio</div>
            </div>
          </div>
        </div>`;
    } else if (kind === "lwrap-gallery") {
      sandbox.innerHTML = `
        <div style="width:${spreadW}px;height:${spreadH}px" class="relative flex flex-col ${theme.paperBg} px-7 py-5">
          <div class="flex items-center justify-between pb-2 text-[10px]">Header</div>
          <div class="grid flex-1 min-h-0 grid-cols-12 gap-5 overflow-hidden">
            <div class="col-span-5 flex flex-col gap-3">
              <div class="h-[190px] w-full"></div>
              <div class="grid grid-cols-2 gap-2.5 flex-1 min-h-0"></div>
            </div>
            <div class="col-span-7 flex flex-col min-h-0">
              <div class="grid flex-1 min-h-0 grid-cols-2 gap-4 overflow-hidden">
                <div class="__col_outer min-h-0 overflow-hidden"><div class="__col_inner space-y-2.5 text-[12px] leading-[1.64] text-gray-800"></div></div>
                <div class="__col_outer min-h-0 overflow-hidden"><div class="__col_inner space-y-2.5 text-[12px] leading-[1.64] text-gray-800"></div></div>
              </div>
            </div>
          </div>
          <div class="mt-2 border-t pt-1.5 text-[9.5px]">Folio</div>
        </div>`;
    } else if (kind === "visual-interlude") {
      sandbox.innerHTML = `
        <div style="width:${spreadW}px;height:${spreadH}px" class="relative flex items-center justify-end p-8">
          <div class="w-[46%] flex flex-col p-6">
            <div class="__col_outer min-h-0 max-h-[260px] overflow-hidden"><div class="__col_inner space-y-2.5 text-[12px] leading-[1.64] text-gray-800"></div></div>
          </div>
        </div>`;
    } else {
      // closing-spread
      sandbox.innerHTML = `
        <div style="width:${spreadW}px;height:${spreadH}px" class="relative flex flex-col ${theme.paperBg} px-7 py-5">
          <div class="flex items-center gap-3 pb-1.5"><span class="px-2.5 py-0.5 text-[9.5px]">Rubric</span></div>
          <div class="mt-2 grid flex-1 min-h-0 grid-cols-2 gap-12 overflow-hidden">
            <div class="__col_outer min-h-0 overflow-hidden"><div class="__col_inner space-y-2.5 text-[12px] leading-[1.64] text-gray-800"></div></div>
            <div class="flex min-h-0 flex-col justify-between overflow-hidden">
              <div class="__col_outer flex-1 min-h-0 overflow-hidden"><div class="__col_inner space-y-2.5 text-[12px] leading-[1.64] text-gray-800"></div></div>
              <div class="mt-3 h-[86px] shrink-0"></div>
            </div>
          </div>
          <div class="mt-2 border-t pt-1.5 text-[9.5px]">Folio</div>
        </div>`;
    }

    const outers = Array.from(sandbox.querySelectorAll(".__col_outer")) as HTMLElement[];
    const colEls = Array.from(sandbox.querySelectorAll(".__col_inner")) as HTMLElement[];
    const avails = outers.map((el, idx) => {
      // Subtract caption height for col 0 of panoramic-3col
      if (kind === "panoramic-3col" && idx === 0) {
        const cap = el.querySelector("p");
        const capH = cap ? cap.getBoundingClientRect().height + 8 : 30;
        return Math.max(120, Math.floor(el.clientHeight - capH) - 6);
      }
      return Math.max(120, Math.floor(el.clientHeight) - 6);
    });
    return { colEls, avails };
  };

  const doesColFit = (el: HTMLElement, maxH: number, slice: string[], useFirstDrop: boolean): { fits: boolean; usedH: number } => {
    let dropUsed = false;
    el.innerHTML = slice
      .map((b) => {
        const isProse = !isSubheading(b) && !isLinkInfoBlock(b) && !isBulletLine(b);
        const drop = useFirstDrop && isProse && !dropUsed;
        if (drop) dropUsed = true;
        return blockToMeasureHtml(b, theme, drop);
      })
      .join("");
    const usedH = Math.ceil(el.getBoundingClientRect().height);
    return { fits: usedH <= maxH, usedH };
  };

  const interiorRotation: UnifiedSpreadKind[][] = [
    ["panoramic-3col", "lwrap-gallery", "portrait-left-guide", "bento-3col", "monochrome-split"],
    ["bento-3col", "lwrap-gallery", "monochrome-split", "panoramic-3col", "portrait-left-guide"],
    ["portrait-left-guide", "bento-3col", "lwrap-gallery", "panoramic-3col", "monochrome-split"],
  ];
  const rot = interiorRotation[Math.abs(issue.id) % interiorRotation.length];

  const queue = [...rawBlocks];
  const spreads: UnifiedSpreadData[] = [];
  let spreadCounter = 1;
  let pageCursor = 2;

  while (queue.length > 0) {
    const remainingChars = queue.reduce((s, b) => s + b.length, 0);
    let kind: UnifiedSpreadKind;
    if (spreads.length === 0) {
      kind = "opener-classic";
    } else if (spreads.length === 2 && queue.length >= 10) {
      kind = "visual-interlude";
    } else if (remainingChars < 1600 && queue.length <= 10) {
      kind = "closing-spread";
    } else {
      kind = rot[(spreads.length - 1) % rot.length];
    }

    const { colEls, avails } = createColumnsForKind(kind);
    const cols: string[][] = colEls.map(() => []);

    for (let cIdx = 0; cIdx < colEls.length && queue.length > 0; cIdx++) {
      const colEl = colEls[cIdx];
      const maxH = avails[cIdx];
      const useDrop = (kind === "opener-classic" || kind === "monochrome-split") && cIdx === 0;
      let curH = 0;

      while (queue.length > 0) {
        const next = queue[0];
        const test = doesColFit(colEl, maxH, [...cols[cIdx], next], useDrop);
        if (test.fits) {
          if (isSubheading(next) && queue.length > 1) {
            const withNext = doesColFit(colEl, maxH, [...cols[cIdx], next, queue[1]], useDrop);
            if (!withNext.fits) {
              const cuts =
                !isSubheading(queue[1]) && !isLinkInfoBlock(queue[1]) && !isBulletLine(queue[1])
                  ? getSentenceCutOffsets(queue[1])
                  : [];
              let fitH: string | null = null;
              let fitT: string | null = null;
              for (let k = cuts.length - 1; k >= 0; k--) {
                const h = queue[1].slice(0, cuts[k]).trim();
                const t = queue[1].slice(cuts[k]).trim();
                if (doesColFit(colEl, maxH, [...cols[cIdx], next, h], useDrop).fits) {
                  fitH = h;
                  fitT = t;
                  break;
                }
              }
              if (fitH && fitT) {
                cols[cIdx].push(next, fitH);
                queue.splice(0, 2, fitT);
                break;
              }
              if (cols[cIdx].length > 0) break;
            }
          }
          cols[cIdx].push(next);
          curH = test.usedH;
          queue.shift();
        } else {
          const remPx = maxH - curH;
          if (remPx >= 72 && !isSubheading(next) && !isLinkInfoBlock(next) && !isBulletLine(next)) {
            const cuts = getSentenceCutOffsets(next);
            let bestCut = -1;
            for (let k = cuts.length - 1; k >= 0; k--) {
              const head = next.slice(0, cuts[k]).trim();
              const res = doesColFit(colEl, maxH, [...cols[cIdx], head], useDrop);
              if (res.fits) {
                bestCut = cuts[k];
                break;
              }
            }
            if (bestCut > 0) {
              cols[cIdx].push(next.slice(0, bestCut).trim());
              queue[0] = next.slice(bestCut).trim();
              break;
            }
          }
          if (cols[cIdx].length === 0) {
            cols[cIdx].push(next);
            queue.shift();
          }
          break;
        }
      }
    }

    const spreadBlocks = cols.flat();
    const localHighlights = spreadBlocks.filter(isSubheading);

    spreads.push({
      kind,
      spreadNumber: spreadCounter++,
      leftPageNumber: pageCursor,
      rightPageNumber: pageCursor + 1,
      columns: cols,
      photos: [
        pickCategoryPhoto(issue.category, spreads.length * 2),
        pickCategoryPhoto(issue.category, spreads.length * 2 + 1),
        pickCategoryPhoto(issue.category, spreads.length * 2 + 2),
      ],
      highlights: localHighlights.length > 0 ? localHighlights : allHighlights.slice(0, 4),
      isLastSpread: queue.length === 0,
    });
    pageCursor += 2;
  }

  return spreads;
  } finally {
    sandbox.parentNode?.removeChild(sandbox);
  }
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
      : { vw: 1280, vh: 800, isMobile: false, sheetW: 532, sheetH: 710 }
  );

  const [packedSpreads, setPackedSpreads] = useState<UnifiedSpreadData[]>(() => [
    {
      kind: "opener-classic",
      spreadNumber: 1,
      leftPageNumber: 2,
      rightPageNumber: 3,
      columns: [rawBlocks.slice(0, 3), rawBlocks.slice(3, 6)],
      photos: [pickCategoryPhoto(issue.category, 0), pickCategoryPhoto(issue.category, 1)],
      highlights: rawBlocks.filter(isSubheading).slice(0, 4),
      isLastSpread: true,
    },
  ]);

  useLayoutEffect(() => {
    const res = measureAndPackUnifiedSpreads(rawBlocks, issue, metrics);
    setPackedSpreads(res);
  }, [rawBlocks, issue, metrics]);

  const pages = useMemo<FlipPageItem[]>(() => {
    const list: FlipPageItem[] = [];
    let pageNum = 1;

    list.push({
      pageNumber: pageNum++,
      kind: "cover",
      image: issue.image,
    });

    if (metrics.isMobile) {
      // Mobile: 1 crisp readable page per swipe
      packedSpreads.forEach((sp, spIdx) => {
        sp.columns.forEach((colBlocks, cIdx) => {
          if (colBlocks.length === 0) return;
          list.push({
            pageNumber: pageNum++,
            kind: "mobile-text",
            paragraphs: colBlocks,
            isOpener: spIdx === 0 && cIdx === 0,
          });
        });
      });
    } else {
      // Desktop: Full double-page unified Pulse spreads sliced cleanly across the spine
      packedSpreads.forEach((sp) => {
        const leftPg = pageNum++;
        const rightPg = pageNum++;
        const spreadWithPages: UnifiedSpreadData = {
          ...sp,
          leftPageNumber: leftPg,
          rightPageNumber: rightPg,
        };
        list.push({
          pageNumber: leftPg,
          kind: "unified-half",
          unifiedSpread: spreadWithPages,
          halfSide: "left",
        });
        list.push({
          pageNumber: rightPg,
          kind: "unified-half",
          unifiedSpread: spreadWithPages,
          halfSide: "right",
        });
      });
    }

    if (Array.isArray(issue.images) && issue.images.length > 1) {
      for (let i = 1; i < issue.images.length; i++) {
        list.push({
          pageNumber: pageNum++,
          kind: "image",
          image: issue.images[i],
        });
      }
    }

    list.push({
      pageNumber: pageNum++,
      kind: "back",
    });

    return list;
  }, [issue, packedSpreads, metrics.isMobile]);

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
    return `Spread ${activeSpread[0] + 1}–${activeSpread[1] + 1} of ${pages.length}`;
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
              alt={`${issue.headline} spread`}
              draggable={false}
              className="h-full w-full object-contain pointer-events-none"
            />
          </div>
          <div className="mt-2 flex items-center justify-between text-[10px] text-gray-400">
            <span>{issue.category}</span>
            <span>{item.pageNumber}</span>
          </div>
        </div>
      );
    }

    if (item.kind === "unified-half" && item.unifiedSpread) {
      const half = item.halfSide ?? (side === "right" ? "right" : "left");
      return (
        <div className={`relative h-full w-full overflow-hidden ${spineShadow}`}>
          <div
            style={{
              width: metrics.sheetW * 2,
              height: metrics.sheetH,
              transform: half === "right" ? "translateX(-50%)" : "none",
            }}
          >
            <UnifiedSpreadView
              spread={item.unifiedSpread}
              issue={issue}
              spreadW={metrics.sheetW * 2}
              spreadH={metrics.sheetH}
            />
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

    // Mobile single-page readable fallback
    const theme = pickIssueDesignTheme(issue.category);
    return (
      <div className={`relative flex h-full w-full flex-col ${theme.paperBg} p-5 select-none ${spineShadow}`}>
        <div className="mb-2 flex items-center gap-2">
          <span className={`${theme.pillBg} px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-white`}>
            {issue.category}
          </span>
          <span className="h-px flex-1 bg-black/15" />
          <span className="text-[9px] font-bold uppercase text-gray-500">{issue.editionLabel}</span>
        </div>
        {item.isOpener && (
          <h2 className="mb-2 font-serif text-[17px] font-bold leading-snug text-[#111111]">
            {issue.headline}
          </h2>
        )}
        <div className="flex-1 min-h-0 space-y-2 overflow-hidden text-[11.5px] leading-[1.56] text-gray-800">
          {item.paragraphs?.map((para, idx) =>
            renderEditorialBlock(para, idx, theme, Boolean(item.isOpener && idx === 0))
          )}
        </div>
        <div className="mt-2 border-t border-gray-200 pt-1 text-[9.5px] font-bold uppercase text-gray-500">
          {String(item.pageNumber).padStart(2, "0")} | The Pride Times
        </div>
      </div>
    );
  };

  const renderDesktopBook = () => {
    const fromSpread = activeFlip ? spreads[activeFlip.fromIdx] : spreads[currentIndex];
    const toSpread = activeFlip ? spreads[activeFlip.toIdx] : spreads[currentIndex];

    if (!activeFlip && fromSpread.length === 1) {
      const onlyPage = fromSpread[0];
      const isFront = onlyPage === 0;
      if (isFront) {
        return (
          <div
            key="desktop-front"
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
          key="desktop-back"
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
          key="desktop-door-front"
          className="relative flex"
          style={{
            width: metrics.sheetW * 2,
            height: metrics.sheetH,
            transformStyle: "preserve-3d",
            perspective: "2400px",
          }}
        >
          <div className="h-full w-1/2 bg-transparent" />
          <div className="h-full w-1/2 bg-[#FAF9F7] shadow-[0_24px_60px_rgba(0,0,0,0.6),2px_0_0_#EAE6DE,4px_0_0_#D2CCC0]">
            {renderSheet(rightUnderPage, "right")}
          </div>

          <div
            className={`pointer-events-none absolute inset-y-0 z-30 w-1/2 will-change-transform ${isOpeningFront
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
          key="desktop-door-back"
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
            className={`pointer-events-none absolute inset-y-0 z-30 w-1/2 will-change-transform ${isClosingBack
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
        key="desktop-spread"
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
          className="h-full w-1/2 cursor-pointer bg-[#FAF9F7]"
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

        <div className="pointer-events-none absolute inset-y-0 left-1/2 z-20 w-6 -translate-x-1/2 bg-gradient-to-r from-transparent via-black/[0.04] to-transparent" />

        {activeFlip && (
          <div
            key={`leaf-${activeFlip.dir}-${activeFlip.fromIdx}`}
            className={`pointer-events-none absolute inset-y-0 z-30 w-1/2 will-change-transform ${activeFlip.dir === "next"
              ? "right-0 origin-left animate-[leafTurnNext_0.65s_cubic-bezier(0.45,0.05,0.25,1)_forwards]"
              : "left-0 origin-right animate-[leafTurnPrev_0.65s_cubic-bezier(0.45,0.05,0.25,1)_forwards]"
              }`}
            style={{ transformStyle: "preserve-3d" }}
          >
            <div className="absolute inset-0 h-full w-full shadow-2xl" style={{ backfaceVisibility: "hidden" }}>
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
          key="mobile-front"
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
        key="mobile-spread"
        className="relative bg-[#141518] shadow-[0_22px_55px_rgba(0,0,0,0.6),2px_0_0_#EAE6DE,4px_0_0_#D2CCC0]"
        style={{
          width: metrics.sheetW,
          height: metrics.sheetH,
          transformStyle: "preserve-3d",
          perspective: "2000px",
        }}
      >
        <div className="absolute inset-0 h-full w-full">{renderSheet(underIdx, "single")}</div>

        {activeFlip && (
          <div
            key={`mleaf-${activeFlip.dir}-${activeFlip.fromIdx}`}
            className={`pointer-events-none absolute inset-0 z-20 h-full w-full origin-left ${activeFlip.dir === "next"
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
      translate="no"
      onContextMenu={(e) => e.preventDefault()}
      className={`notranslate flex min-h-screen flex-col text-white select-none antialiased transition-opacity duration-200 ${isLeaving ? "opacity-0" : "opacity-100 animate-[stageFadeIn_0.32s_ease-out]"
        }`}
      style={{
        background: "radial-gradient(circle at 50% 45%, #272930 0%, #16171B 68%, #0E0F12 100%)",
      }}
    >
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

      <main
        className={`relative flex flex-1 items-center justify-center px-3 py-4 sm:px-10 ${zoom > 1 ? "overflow-auto" : "overflow-hidden"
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
          className="fixed left-2 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-white/15 bg-[#111214]/85 text-white transition-colors hover:border-[#ED1C24] hover:bg-[#ED1C24] disabled:cursor-not-allowed disabled:opacity-20 sm:left-4 sm:h-11 sm:w-11"
        >
          <ChevronLeft size={20} />
        </button>

        <div
          key={isMobile ? "book-mobile" : "book-desktop"}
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
          className="fixed right-2 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-white/15 bg-[#111214]/85 text-white transition-colors hover:border-[#ED1C24] hover:bg-[#ED1C24] disabled:cursor-not-allowed disabled:opacity-20 sm:right-4 sm:h-11 sm:w-11"
        >
          <ChevronRight size={20} />
        </button>
      </main>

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
                  className={`flex h-20 w-16 shrink-0 flex-col items-center justify-center border text-[10px] font-bold transition-colors ${isSelected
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
                      {p.kind === "back" ? "Back" : `Pg ${p.pageNumber}`}
                    </span>
                  )}
                  <span className="mt-0.5 text-[9px] text-gray-400">{p.pageNumber}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      <footer className="z-30 pb-3 pt-1 px-4">
        <div className="mx-auto flex max-w-2xl flex-col overflow-hidden border border-white/15 bg-[#111214] shadow-2xl">
          <div className="h-[2px] w-full bg-white/10">
            <div className="h-full bg-[#ED1C24] transition-all duration-300" style={{ width: `${progressPct}%` }} />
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

              <span className="min-w-[118px] text-center font-mono text-[11px] font-medium tracking-tight text-gray-200">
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
                className={`p-1.5 transition-colors ${showThumbnails ? "text-[#ED1C24]" : "text-gray-300 hover:text-white"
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
