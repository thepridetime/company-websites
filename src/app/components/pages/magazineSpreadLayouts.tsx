import React from "react";
import { ExternalLink, Globe } from "lucide-react";

export type UnifiedSpreadKind =
  | "opener-classic"
  | "panoramic-3col"
  | "bento-3col"
  | "portrait-left-guide"
  | "monochrome-split"
  | "lwrap-gallery"
  | "visual-interlude"
  | "closing-spread";

export interface EditorialPhotoSpec {
  src: string;
  objectPos: "object-top" | "object-center";
  caption: string;
}

export interface EditorialDesignTheme {
  pillBg: string;
  accentText: string;
  accentBorder: string;
  dropcapClass: string;
  calloutBg: string;
  paperBg: string;
}

export interface UnifiedSpreadData {
  kind: UnifiedSpreadKind;
  spreadNumber: number;
  leftPageNumber: number;
  rightPageNumber: number;
  columns: string[][];
  photos: EditorialPhotoSpec[];
  highlights: string[];
  isLastSpread: boolean;
  linkBlock?: string;
}

export interface MagazineIssueLike {
  id: number;
  month: string;
  editionLabel: string;
  headline: string;
  dek?: string;
  image: string;
  images?: string[];
  category: string;
  author: string;
  readTime: string;
  content: string;
}

export const CATEGORY_EDITORIAL_PHOTOS: Record<string, EditorialPhotoSpec[]> = {
  healthcare: [
    { src: "/editorial/ai-magazine-2026/ai_health_clinic.jpg", objectPos: "object-center", caption: "Modern holistic care and restorative wellness architecture." },
    { src: "/editorial/verified-2026/09_executive_boardroom_2.jpg", objectPos: "object-center", caption: "Interdisciplinary healthcare collaboration and outreach." },
    { src: "/editorial/verified-magazine-2026/eco_farm_11.jpg", objectPos: "object-center", caption: "Clean nutrition and restorative living systems." },
    { src: "/editorial/verified-books-media-2026/17_solar_farm_india.jpg", objectPos: "object-center", caption: "Sustainable community infrastructure and resilience." },
    { src: "/editorial/verified-books-media-2026/15_stockholm_nobel_hall.jpg", objectPos: "object-center", caption: "Global scientific and medical research excellence." },
    { src: "/editorial/verified-2026/07_power_grid_substation.jpg", objectPos: "object-center", caption: "Reliable civic infrastructure powering regional clinics." },
    { src: "/editorial/verified-books-media-2026/02_nypl_reading_room.jpg", objectPos: "object-center", caption: "Public health education and clinical scholarship." },
    { src: "/editorial/verified-2026/06_antitrust_regulation.jpg", objectPos: "object-center", caption: "Healthcare governance and patient safety standards." },
    { src: "/editorial/verified-books-media-2026/11_bharat_mandapam_delhi.jpg", objectPos: "object-center", caption: "Community health summits and institutional partnerships." },
    { src: "/editorial/verified-magazine-2026/edu_library_03.jpg", objectPos: "object-center", caption: "Evidence-led medical archives and wellness research." },
  ],
  technology: [
    { src: "/editorial/ai-magazine-2026/ai_tech_enterprise.jpg", objectPos: "object-center", caption: "Enterprise compute architecture and scalable AI." },
    { src: "/editorial/verified-2026/05_semiconductor_wafer.jpg", objectPos: "object-center", caption: "Precision silicon design and hardware engineering." },
    { src: "/editorial/verified-2026/03_automotive_factory_ai.jpg", objectPos: "object-center", caption: "Automated robotics and industrial intelligence." },
    { src: "/editorial/verified-2026/02_cybersecurity_soc.jpg", objectPos: "object-center", caption: "Digital infrastructure defense and operational security." },
    { src: "/editorial/verified-books-media-2026/13_taipei_computex.jpg", objectPos: "object-center", caption: "Global semiconductor and hardware innovation hubs." },
    { src: "/editorial/verified-books-media-2026/11_bharat_mandapam_delhi.jpg", objectPos: "object-center", caption: "Population-scale AI and digital public infrastructure." },
    { src: "/editorial/verified-2026/01_enterprise_ai_datacenter.jpg", objectPos: "object-center", caption: "Applied machine intelligence across enterprise workflows." },
    { src: "/editorial/verified-2026/01_enterprise_ai_datacenter_2.jpg", objectPos: "object-center", caption: "High-density cloud infrastructure and compute clusters." },
    { src: "/editorial/verified-2026/05_semiconductor_wafer_2.jpg", objectPos: "object-center", caption: "Next-generation fabrication and chip architecture." },
    { src: "/editorial/verified-markets-2026/06_robotics_tech.jpg", objectPos: "object-center", caption: "Autonomous systems and applied engineering." },
  ],
  business: [
    { src: "/editorial/ai-magazine-2026/ai_biz_skyline.jpg", objectPos: "object-center", caption: "Global capital flows and market strategy." },
    { src: "/editorial/ai-magazine-2026/ai_tech_enterprise.jpg", objectPos: "object-center", caption: "Digital enterprise transformation and executive scale." },
    { src: "/editorial/verified-2026/09_executive_boardroom.jpg", objectPos: "object-center", caption: "Executive governance and long-term capital discipline." },
    { src: "/editorial/verified-magazine-2026/biz_port_07.jpg", objectPos: "object-center", caption: "International maritime logistics and trade corridors." },
    { src: "/editorial/verified-books-media-2026/14_singapore_marina_bay.jpg", objectPos: "object-center", caption: "Asia-Pacific financial and commercial summits." },
    { src: "/editorial/verified-markets-2026/04_global_ma_markets.jpg", objectPos: "object-center", caption: "Institutional markets and cross-border dealmaking." },
    { src: "/editorial/verified-2026/04_jakarta_skyline_infra.jpg", objectPos: "object-center", caption: "Integrated business districts and urban skylines." },
    { src: "/editorial/verified-2026/10_global_tech_markets_2.jpg", objectPos: "object-center", caption: "Global exchanges and enterprise growth." },
    { src: "/editorial/verified-markets-2026/02_lng_tanker_energy.jpg", objectPos: "object-center", caption: "Global supply chains and maritime energy trade." },
    { src: "/editorial/verified-2026/04_jakarta_skyline_infra_2.jpg", objectPos: "object-center", caption: "Emerging commercial corridors across Asia." },
  ],
  leadership: [
    { src: "/editorial/ai-magazine-2026/ai_biz_skyline.jpg", objectPos: "object-center", caption: "Executive vision and purposeful leadership." },
    { src: "/editorial/verified-books-media-2026/10_wef_davos.jpg", objectPos: "object-center", caption: "Global leadership forums and strategic dialogue." },
    { src: "/editorial/verified-2026/09_executive_boardroom.jpg", objectPos: "object-center", caption: "Building enduring organizations across borders." },
    { src: "/editorial/verified-magazine-2026/eco_farm_11.jpg", objectPos: "object-center", caption: "Sustainable ecosystems and future-ready enterprise." },
    { src: "/editorial/verified-books-media-2026/15_stockholm_nobel_hall.jpg", objectPos: "object-center", caption: "Global recognition for enduring societal impact." },
    { src: "/editorial/verified-books-media-2026/14_singapore_marina_bay.jpg", objectPos: "object-center", caption: "International strategy across Asia and Europe." },
    { src: "/editorial/ai-magazine-2026/ai_tech_enterprise.jpg", objectPos: "object-center", caption: "Architectural clarity in modern organizations." },
    { src: "/editorial/verified-2026/09_executive_boardroom_2.jpg", objectPos: "object-center", caption: "Boardroom alignment and institutional stewardship." },
    { src: "/editorial/verified-markets-2026/04_global_ma_markets_2.jpg", objectPos: "object-center", caption: "Global capital leadership and strategic partnerships." },
    { src: "/editorial/verified-2026/06_antitrust_regulation_2.jpg", objectPos: "object-center", caption: "Policy leadership and regulatory governance." },
  ],
  education: [
    { src: "/editorial/verified-magazine-2026/edu_library_03.jpg", objectPos: "object-center", caption: "Knowledge archives and lifelong learning." },
    { src: "/editorial/verified-books-media-2026/02_nypl_reading_room.jpg", objectPos: "object-center", caption: "Academic research and public scholarship." },
    { src: "/editorial/verified-magazine-2026/edu_lecture_04.jpg", objectPos: "object-center", caption: "Expanding educational access across emerging hubs." },
    { src: "/editorial/verified-books-media-2026/07_author_book_signing.jpg", objectPos: "object-center", caption: "Independent publishing and community literacy." },
    { src: "/editorial/verified-books-media-2026/01_library_books.jpg", objectPos: "object-center", caption: "Connecting regional talent with global opportunity." },
    { src: "/editorial/verified-books-media-2026/15_stockholm_nobel_hall.jpg", objectPos: "object-center", caption: "Cultural institutions and civic learning." },
    { src: "/editorial/verified-2026/06_antitrust_regulation.jpg", objectPos: "object-center", caption: "Cross-border academic and policy exchange." },
    { src: "/editorial/verified-books-media-2026/11_bharat_mandapam_delhi.jpg", objectPos: "object-center", caption: "Public-sector digital learning ecosystems." },
    { src: "/editorial/ai-magazine-2026/ai_health_clinic.jpg", objectPos: "object-center", caption: "Holistic mentorship and mindful learning spaces." },
    { src: "/editorial/verified-magazine-2026/eco_farm_11.jpg", objectPos: "object-center", caption: "Environmental literacy and sustainable stewardship." },
  ],
};

export function pickCategoryPhoto(category: string | undefined, idx: number): EditorialPhotoSpec {
  const cat = (category ?? "").toLowerCase();
  const key = cat.includes("health")
    ? "healthcare"
    : cat.includes("tech")
    ? "technology"
    : cat.includes("business")
    ? "business"
    : cat.includes("edu")
    ? "education"
    : "leadership";
  const pool = CATEGORY_EDITORIAL_PHOTOS[key];
  return pool[idx % pool.length];
}

export function pickIssueDesignTheme(category?: string): EditorialDesignTheme {
  const cat = (category ?? "").toLowerCase();
  if (cat.includes("health")) {
    return {
      pillBg: "bg-[#1F4E46]",
      accentText: "text-[#1B8A4B]",
      accentBorder: "border-[#1F4E46]",
      dropcapClass:
        "first-letter:float-left first-letter:font-serif first-letter:text-[32px] first-letter:font-extrabold first-letter:leading-[0.84] first-letter:pr-1 first-letter:pt-0.5 first-letter:text-[#1B8A4B]",
      calloutBg: "bg-[#EEF3EF]",
      paperBg: "bg-[#FAFDFB]",
    };
  }
  if (cat.includes("tech") || cat.includes("business")) {
    return {
      pillBg: "bg-[#1E3A8A]",
      accentText: "text-[#1E3A8A]",
      accentBorder: "border-[#1E3A8A]",
      dropcapClass:
        "first-letter:float-left first-letter:font-serif first-letter:text-[32px] first-letter:font-extrabold first-letter:leading-[0.84] first-letter:pr-1 first-letter:pt-0.5 first-letter:text-[#1E3A8A]",
      calloutBg: "bg-[#F4F2EC]",
      paperBg: "bg-[#FFFEFC]",
    };
  }
  if (cat.includes("edu")) {
    return {
      pillBg: "bg-[#141619]",
      accentText: "text-[#B45309]",
      accentBorder: "border-[#B45309]",
      dropcapClass:
        "first-letter:float-left first-letter:font-serif first-letter:text-[32px] first-letter:font-extrabold first-letter:leading-[0.84] first-letter:pr-1 first-letter:pt-0.5 first-letter:text-[#B45309]",
      calloutBg: "bg-[#F5F2EB]",
      paperBg: "bg-[#FAF9F7]",
    };
  }
  return {
    pillBg: "bg-[#D71920]",
    accentText: "text-[#D71920]",
    accentBorder: "border-[#D71920]",
    dropcapClass:
      "first-letter:float-left first-letter:font-serif first-letter:text-[32px] first-letter:font-extrabold first-letter:leading-[0.84] first-letter:pr-1 first-letter:pt-0.5 first-letter:text-[#D71920]",
    calloutBg: "bg-[#F5F2EB]",
    paperBg: "bg-[#FAF9F6]",
  };
}

export function isSubheading(text: string): boolean {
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

export function isLinkInfoBlock(text: string): boolean {
  const hasUrl = /(https?:\/\/[^\s|]+|www\.[^\s|]+|\b[a-z0-9-]+\.(?:com|in|co\.in|org|net|io|ai)\b)/i.test(text);
  const hasMetaPrefix =
    /^(Company|Website|Founder|Location|Contact|Email|LinkedIn|Instagram|Follow|Connect)\s*:/i.test(text) ||
    text.includes("Website:") ||
    text.includes(" | ");
  return hasUrl && hasMetaPrefix;
}

export function isBulletLine(text: string): boolean {
  return /^(?:[-•*]|\d+\.)\s/.test(text);
}

function normalizeHref(raw: string): string {
  const cleaned = raw.replace(/[.,;)]+$/, "");
  if (/^https?:\/\//i.test(cleaned)) return cleaned;
  return `https://${cleaned}`;
}

export function renderInlineTextWithLinks(text: string): React.ReactNode {
  const urlRegex =
    /(https?:\/\/[^\s|,;)]+|www\.[^\s|,;)]+|\b[a-z0-9-]+\.(?:com|in|co\.in|org|net|io|ai)(?:\/[^\s|,;)]*)?)/gi;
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

export function renderEditorialBlock(
  para: string,
  idx: number,
  theme: EditorialDesignTheme,
  applyDropcap = false
): React.ReactNode {
  if (isSubheading(para)) {
    const idxNum = String((idx % 9) + 1).padStart(2, "0");
    return (
      <h3
        key={idx}
        className={`mt-1 flex items-baseline gap-2 border-l-2 ${theme.accentBorder} pl-2.5 pt-0.5 font-serif text-[13px] font-bold leading-snug text-[#111111]`}
      >
        <span className={`font-mono text-[9.5px] font-extrabold tracking-widest ${theme.accentText}`}>
          {idxNum}
        </span>
        <span>{para}</span>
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
        className={`mt-2 border border-[#E2DDD3] border-l-[3px] ${theme.accentBorder} ${theme.calloutBg} px-3.5 py-2.5 text-left`}
      >
        <div
          className={`mb-1.5 flex items-center gap-1.5 text-[9.5px] font-extrabold uppercase tracking-[0.16em] ${theme.accentText}`}
        >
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

  if (isBulletLine(para)) {
    const clean = para.replace(/^(?:[-•*]|\d+\.)\s+/, "");
    return (
      <p key={idx} className="relative pl-3.5 text-left">
        <span className={`absolute left-0 top-0 text-[9px] ${theme.accentText}`}>●</span>
        {renderInlineTextWithLinks(clean)}
      </p>
    );
  }

  return (
    <p key={idx} className={`text-left indent-3 ${applyDropcap ? `!indent-0 ${theme.dropcapClass}` : ""}`}>
      {renderInlineTextWithLinks(para)}
    </p>
  );
}

function SpreadChromeTop({
  leftLabel,
  rightLabel,
  theme,
  light = false,
}: {
  leftLabel: string;
  rightLabel: string;
  theme: EditorialDesignTheme;
  light?: boolean;
}) {
  return (
    <div className="flex items-center gap-3 pb-1.5">
      <span
        className={`${theme.pillBg} px-2.5 py-0.5 text-[9.5px] font-extrabold uppercase tracking-[0.16em] text-white`}
      >
        {leftLabel}
      </span>
      <span className={`h-px flex-1 ${light ? "bg-white/40" : "bg-black/20"}`} />
      <span
        className={`text-[10px] font-bold uppercase tracking-[0.15em] ${
          light ? "text-white/90" : "text-gray-600"
        }`}
      >
        {rightLabel}
      </span>
    </div>
  );
}

function SpreadChromeBottom({
  spread,
  editionLabel,
  light = false,
}: {
  spread: UnifiedSpreadData;
  editionLabel: string;
  light?: boolean;
}) {
  const leftNum = String(spread.leftPageNumber).padStart(2, "0");
  const rightNum = String(spread.rightPageNumber).padStart(2, "0");
  return (
    <div
      className={`mt-2 flex items-center justify-between border-t pt-1.5 text-[9.5px] font-bold uppercase tracking-wider ${
        light ? "border-white/25 text-white/85" : "border-gray-200 text-gray-500"
      }`}
    >
      <span>
        {leftNum} | The Pride Times | {editionLabel}
      </span>
      <span>
        {editionLabel} | The Pride Times | {rightNum}
      </span>
    </div>
  );
}

function ColumnProse({
  blocks,
  theme,
  useFirstDropcap = false,
}: {
  blocks: string[];
  theme: EditorialDesignTheme;
  useFirstDropcap?: boolean;
}) {
  let dropUsed = false;
  return (
    <div className="space-y-2.5 text-[12px] leading-[1.64] text-gray-800">
      {blocks.map((para, idx) => {
        const isProse = !isSubheading(para) && !isLinkInfoBlock(para) && !isBulletLine(para);
        const applyDrop = useFirstDropcap && isProse && !dropUsed;
        if (applyDrop) dropUsed = true;
        return renderEditorialBlock(para, idx, theme, applyDrop);
      })}
    </div>
  );
}

export function UnifiedSpreadView({
  spread,
  issue,
  spreadW,
  spreadH,
}: {
  spread: UnifiedSpreadData;
  issue: MagazineIssueLike;
  spreadW: number;
  spreadH: number;
}) {
  const theme = pickIssueDesignTheme(issue.category);
  const p0 = spread.photos[0] ?? pickCategoryPhoto(issue.category, 0);
  const p1 = spread.photos[1] ?? pickCategoryPhoto(issue.category, 1);
  const p2 = spread.photos[2] ?? pickCategoryPhoto(issue.category, 2);

  // 1. PULSE STYLE 08: CLASSIC OPENER SPREAD (2-Col Lead Left + Photo Stack & Grey Sidebar Right)
  if (spread.kind === "opener-classic") {
    return (
      <div
        style={{ width: spreadW, height: spreadH }}
        className={`relative flex flex-col ${theme.paperBg} px-7 py-5 select-none`}
      >
        <SpreadChromeTop leftLabel="Cover Story" rightLabel={issue.category} theme={theme} />

        <div className="mt-1 grid flex-1 min-h-0 grid-cols-2 gap-12 overflow-hidden">
          {/* Left Page: Bold Display Headline + Dek + 2-Column Drop-Cap Prose */}
          <div className="flex min-h-0 flex-col overflow-hidden">
            <div className="text-[9.5px] font-bold uppercase tracking-[0.14em] text-gray-500">
              By {issue.author} · {issue.readTime}
            </div>
            <h2 className="mt-1 font-serif text-[23px] font-bold leading-[1.12] text-[#111111]">
              {issue.headline}
            </h2>
            {issue.dek && (
              <p className="mt-1.5 border-b border-gray-200 pb-2 text-[12px] font-medium leading-snug text-gray-600">
                {issue.dek}
              </p>
            )}
            <div className="mt-2.5 grid flex-1 min-h-0 grid-cols-2 gap-4 overflow-hidden">
              <div className="min-h-0 overflow-hidden">
                <ColumnProse blocks={spread.columns[0] ?? []} theme={theme} useFirstDropcap />
              </div>
              <div className="min-h-0 overflow-hidden">
                <ColumnProse blocks={spread.columns[1] ?? []} theme={theme} />
              </div>
            </div>
          </div>

          {/* Right Page: Large Architectural/Portrait Hero + Secondary Photo + Tinted Sidebar */}
          <div className="flex min-h-0 flex-col gap-3 overflow-hidden">
            <div className="h-[52%] shrink-0 overflow-hidden border border-gray-200 bg-white">
              <img
                src={p0.src}
                alt={issue.headline}
                draggable={false}
                className={`h-full w-full object-cover ${p0.objectPos} pointer-events-none`}
              />
            </div>

            <div className="grid flex-1 min-h-0 grid-cols-2 gap-3 overflow-hidden">
              <div className="overflow-hidden border border-gray-200 bg-white">
                <img
                  src={p1.src}
                  alt={p1.caption}
                  draggable={false}
                  className={`h-full w-full object-cover ${p1.objectPos} pointer-events-none`}
                />
              </div>

              <div className={`flex flex-col justify-between border-t-2 ${theme.accentBorder} ${theme.calloutBg} p-3.5`}>
                <div>
                  <div className={`text-[10px] font-extrabold uppercase tracking-[0.16em] ${theme.accentText}`}>
                    Key Perspectives
                  </div>
                  <ul className="mt-2 space-y-2 text-[11px] font-medium leading-snug text-gray-800">
                    {(spread.highlights.length > 0
                      ? spread.highlights.slice(0, 4)
                      : [issue.category, issue.author, issue.editionLabel]
                    ).map((h, i) => (
                      <li key={i} className="relative pl-3">
                        <span className={`absolute left-0 top-0 text-[8.5px] ${theme.accentText}`}>●</span>
                        <span className="line-clamp-2">{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <p className="border-t border-black/10 pt-1.5 text-[9.5px] italic text-gray-500">
                  {p0.caption}
                </p>
              </div>
            </div>
          </div>
        </div>

        <SpreadChromeBottom spread={spread} editionLabel={issue.editionLabel} />
      </div>
    );
  }

  // 2. PULSE STYLE 09: FULL-WIDTH PANORAMA ACROSS BOTH PAGES + 3 PROSE COLUMNS + TINTED GUIDE BOX
  if (spread.kind === "panoramic-3col") {
    return (
      <div
        style={{ width: spreadW, height: spreadH }}
        className={`relative flex flex-col ${theme.paperBg} px-7 py-5 select-none`}
      >
        <SpreadChromeTop leftLabel={issue.category} rightLabel="Feature Panorama" theme={theme} />

        <div className="mt-1 h-[38%] w-full shrink-0 overflow-hidden border border-gray-200">
          <img
            src={p0.src}
            alt={p0.caption}
            draggable={false}
            className={`h-full w-full object-cover ${p0.objectPos} pointer-events-none`}
          />
        </div>

        <div className="mt-3 grid flex-1 min-h-0 grid-cols-[1fr_1fr_1fr_0.92fr] gap-5 overflow-hidden">
          <div className="min-h-0 overflow-hidden">
            <p className="mb-2 border-b border-gray-200 pb-1.5 text-[10px] italic leading-snug text-gray-500">
              {p0.caption}
            </p>
            <ColumnProse blocks={spread.columns[0] ?? []} theme={theme} />
          </div>
          <div className="min-h-0 overflow-hidden">
            <ColumnProse blocks={spread.columns[1] ?? []} theme={theme} />
          </div>
          <div className="min-h-0 overflow-hidden">
            <ColumnProse blocks={spread.columns[2] ?? []} theme={theme} />
          </div>
          <div className={`flex flex-col justify-between border-t-2 ${theme.accentBorder} ${theme.calloutBg} p-3.5`}>
            <div>
              <h4 className="font-serif text-[15px] font-bold text-[#111111]">
                Highlights &amp; Takeaways
              </h4>
              <ul className="mt-2.5 space-y-2 text-[11px] leading-snug text-gray-800">
                {(spread.highlights.length > 0
                  ? spread.highlights.slice(0, 5)
                  : [issue.headline]
                ).map((h, i) => (
                  <li key={i} className="relative pl-3">
                    <span className={`absolute left-0 top-0 text-[8.5px] ${theme.accentText}`}>●</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="border-t border-black/10 pt-2 text-[9.5px] font-semibold uppercase tracking-wider text-gray-500">
              {issue.category} · {issue.editionLabel}
            </div>
          </div>
        </div>

        <SpreadChromeBottom spread={spread} editionLabel={issue.editionLabel} />
      </div>
    );
  }

  // 3. PULSE STYLE 14: BENTO STAGGERED 3-PHOTO MOSAIC + 3 COLUMNS + FUTURE FOCUS SIDEBAR
  if (spread.kind === "bento-3col") {
    return (
      <div
        style={{ width: spreadW, height: spreadH }}
        className={`relative flex flex-col ${theme.paperBg} px-7 py-5 select-none`}
      >
        <SpreadChromeTop leftLabel="In Focus" rightLabel={issue.category} theme={theme} />

        <div className="mt-1 grid h-[43%] shrink-0 grid-cols-[1.35fr_0.9fr_1.15fr] gap-3 overflow-hidden">
          <div className="relative overflow-hidden border border-gray-200">
            <img src={p0.src} alt={p0.caption} draggable={false} className={`h-full w-full object-cover ${p0.objectPos} pointer-events-none`} />
            <span className="absolute bottom-1.5 left-1.5 bg-black/65 px-2 py-0.5 text-[9px] text-white">
              {issue.category} Perspective
            </span>
          </div>
          <div className="overflow-hidden border border-gray-200">
            <img src={p1.src} alt={p1.caption} draggable={false} className={`h-full w-full object-cover ${p1.objectPos} pointer-events-none`} />
          </div>
          <div className="overflow-hidden border border-gray-200">
            <img src={p2.src} alt={p2.caption} draggable={false} className={`h-full w-full object-cover ${p2.objectPos} pointer-events-none`} />
          </div>
        </div>

        <div className="mt-3 grid flex-1 min-h-0 grid-cols-[1fr_1fr_1fr_0.75fr] gap-5 overflow-hidden">
          <div className="min-h-0 overflow-hidden">
            <ColumnProse blocks={spread.columns[0] ?? []} theme={theme} />
          </div>
          <div className="min-h-0 overflow-hidden">
            <ColumnProse blocks={spread.columns[1] ?? []} theme={theme} />
          </div>
          <div className="min-h-0 overflow-hidden">
            <ColumnProse blocks={spread.columns[2] ?? []} theme={theme} />
          </div>
          <div className={`border-t-2 ${theme.accentBorder} ${theme.calloutBg} p-3`}>
            <div className={`text-[10px] font-extrabold uppercase tracking-[0.14em] ${theme.accentText}`}>
              Future Focus
            </div>
            <p className="mt-1.5 text-[11px] leading-relaxed text-gray-700">
              {issue.dek || issue.headline}
            </p>
            <div className="mt-3 border-t border-black/10 pt-2 text-[9.5px] font-semibold text-gray-500">
              By {issue.author}
            </div>
          </div>
        </div>

        <SpreadChromeBottom spread={spread} editionLabel={issue.editionLabel} />
      </div>
    );
  }

  // 4. PULSE STYLE 10: FULL-BLEED PORTRAIT LEFT PAGE + RIGHT TEXT/PHOTO & DUAL CHECKLISTS
  if (spread.kind === "portrait-left-guide") {
    return (
      <div
        style={{ width: spreadW, height: spreadH }}
        className={`relative flex flex-col ${theme.paperBg} select-none`}
      >
        <div className="grid flex-1 min-h-0 grid-cols-2 overflow-hidden">
          {/* Left Page: Full-Bleed Portrait Photo + Overlay Card */}
          <div className="relative flex flex-col justify-between overflow-hidden bg-[#111317] p-6 text-white">
            <img
              src={p0.src}
              alt={issue.headline}
              draggable={false}
              className={`absolute inset-0 h-full w-full object-cover ${p0.objectPos} pointer-events-none`}
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/70" />
            <div className="relative z-10">
              <span className={`${theme.pillBg} px-2.5 py-0.5 text-[9.5px] font-extrabold uppercase tracking-[0.16em] text-white`}>
                Visual Spotlight
              </span>
              <div className="mt-3 max-w-[260px] bg-white/92 p-3.5 text-[#111111] shadow-md">
                <div className={`text-[9.5px] font-extrabold uppercase tracking-[0.14em] ${theme.accentText}`}>
                  Editorial Note
                </div>
                <p className="mt-1 text-[11px] font-medium leading-snug">{p0.caption}</p>
              </div>
            </div>
            <div className="relative z-10 border-t border-white/25 pt-1.5 text-[9.5px] font-bold uppercase tracking-wider text-white/85">
              {String(spread.leftPageNumber).padStart(2, "0")} | The Pride Times | {issue.editionLabel}
            </div>
          </div>

          {/* Right Page: Top Split (Prose + Photo) + Bottom Dual Checklists */}
          <div className="flex min-h-0 flex-col justify-between px-6 py-5 overflow-hidden">
            <div className="flex items-center gap-3 pb-1.5">
              <span className="h-px flex-1 bg-black/20" />
              <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-gray-600">
                {issue.category}
              </span>
            </div>

            <div className="grid flex-1 min-h-0 grid-cols-[1.05fr_0.95fr] gap-4 overflow-hidden py-2">
              <div className="min-h-0 overflow-hidden">
                <ColumnProse blocks={spread.columns[0] ?? []} theme={theme} />
              </div>
              <div className="flex min-h-0 flex-col gap-3 overflow-hidden">
                <div className="h-[52%] overflow-hidden border border-gray-200">
                  <img
                    src={p1.src}
                    alt={p1.caption}
                    draggable={false}
                    className={`h-full w-full object-cover ${p1.objectPos} pointer-events-none`}
                  />
                </div>
                <div className={`flex-1 border border-[#111111] ${theme.calloutBg} p-3`}>
                  <h4 className="font-serif text-[14px] font-bold text-[#111111]">
                    Core Takeaways
                  </h4>
                  <ul className="mt-1.5 space-y-1.5 text-[10.5px] leading-snug text-gray-800">
                    {(spread.highlights.length > 0
                      ? spread.highlights.slice(0, 3)
                      : [issue.author, issue.category]
                    ).map((h, i) => (
                      <li key={i} className="relative pl-3">
                        <span className={`absolute left-0 top-0 text-[8px] ${theme.accentText}`}>●</span>
                        <span className="line-clamp-2">{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="border-t border-gray-200 pt-1.5 text-right text-[9.5px] font-bold uppercase tracking-wider text-gray-500">
              {issue.editionLabel} | The Pride Times | {String(spread.rightPageNumber).padStart(2, "0")}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 5. PULSE STYLE 07: MONOCHROME ARCHIVE HERO LEFT + COLOR INSET & PROSE RIGHT
  if (spread.kind === "monochrome-split") {
    return (
      <div
        style={{ width: spreadW, height: spreadH }}
        className={`relative flex flex-col ${theme.paperBg} select-none`}
      >
        <div className="grid flex-1 min-h-0 grid-cols-2 overflow-hidden">
          <div className="relative flex flex-col justify-between overflow-hidden bg-[#111] p-6 text-white">
            <img
              src={p0.src}
              alt={issue.headline}
              draggable={false}
              className={`absolute inset-0 h-full w-full object-cover ${p0.objectPos} grayscale contrast-115 pointer-events-none`}
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/60 via-black/35 to-black/85" />
            <div className="relative z-10 flex items-center gap-3">
              <span className={`${theme.pillBg} px-2.5 py-0.5 text-[9.5px] font-extrabold uppercase tracking-[0.16em] text-white`}>
                Perspective · {String(spread.spreadNumber).padStart(2, "0")}
              </span>
              <span className="h-px flex-1 bg-white/40" />
            </div>
            <div className="relative z-10 ml-auto max-w-[84%] border-r-2 border-white/60 pr-4 text-right">
              <h3 className="font-serif text-[25px] font-bold leading-tight text-white drop-shadow-sm">
                {spread.highlights[0] || issue.headline}
              </h3>
              <p className="mt-2 text-[11.5px] text-gray-200">{p0.caption}</p>
            </div>
            <div className="relative z-10 border-t border-white/25 pt-1.5 text-[9.5px] font-bold uppercase tracking-wider text-white/85">
              {String(spread.leftPageNumber).padStart(2, "0")} | The Pride Times | {issue.editionLabel}
            </div>
          </div>

          <div className="flex min-h-0 flex-col justify-between px-6 py-5 overflow-hidden">
            <div className="flex items-center gap-3 pb-2">
              <span className="h-px flex-1 bg-black/20" />
              <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-gray-600">
                {issue.category}
              </span>
            </div>

            <div className="mb-3 h-[145px] shrink-0 overflow-hidden border border-gray-200">
              <img
                src={p1.src}
                alt={p1.caption}
                draggable={false}
                className={`h-full w-full object-cover ${p1.objectPos} grayscale pointer-events-none`}
              />
            </div>

            <div className="grid flex-1 min-h-0 grid-cols-[1.4fr_0.95fr] gap-4 overflow-hidden">
              <div className="min-h-0 overflow-hidden">
                <ColumnProse blocks={spread.columns[0] ?? []} theme={theme} useFirstDropcap />
              </div>
              <div className="flex min-h-0 flex-col gap-2.5 overflow-hidden">
                <div className="flex-1 overflow-hidden border border-gray-200">
                  <img
                    src={p2.src}
                    alt={p2.caption}
                    draggable={false}
                    className={`h-full w-full object-cover ${p2.objectPos} pointer-events-none`}
                  />
                </div>
                <p className="text-[9.5px] italic text-gray-500">{p2.caption}</p>
              </div>
            </div>

            <div className="mt-2 border-t border-gray-200 pt-1.5 text-right text-[9.5px] font-bold uppercase tracking-wider text-gray-500">
              {issue.editionLabel} | The Pride Times | {String(spread.rightPageNumber).padStart(2, "0")}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 5B. PULSE STYLE 12: L-WRAP 3-PHOTO MOSAIC + AIRY PROSE
  if (spread.kind === "lwrap-gallery") {
    return (
      <div
        style={{ width: spreadW, height: spreadH }}
        className={`relative flex flex-col ${theme.paperBg} px-7 py-5 select-none`}
      >
        <SpreadChromeTop leftLabel={issue.category} rightLabel="Visual Tour" theme={theme} />

        <div className="mt-2 grid flex-1 min-h-0 grid-cols-[1.05fr_1.95fr] gap-5 overflow-hidden">
          {/* Left Full-Height Prose Column */}
          <div className="min-h-0 overflow-hidden">
            <ColumnProse blocks={spread.columns[0] ?? []} theme={theme} />
          </div>

          {/* Right: Top 3-Photo Mosaic + Bottom Continuing Prose & Caption */}
          <div className="flex min-h-0 flex-col gap-4 overflow-hidden">
            <div className="grid h-[46%] shrink-0 grid-cols-[1.3fr_1fr_1fr] gap-2.5 overflow-hidden">
              <div className="overflow-hidden border border-gray-200">
                <img src={p0.src} alt={p0.caption} draggable={false} className={`h-full w-full object-cover ${p0.objectPos} pointer-events-none`} />
              </div>
              <div className="overflow-hidden border border-gray-200">
                <img src={p1.src} alt={p1.caption} draggable={false} className={`h-full w-full object-cover ${p1.objectPos} pointer-events-none`} />
              </div>
              <div className="overflow-hidden border border-gray-200">
                <img src={p2.src} alt={p2.caption} draggable={false} className={`h-full w-full object-cover ${p2.objectPos} pointer-events-none`} />
              </div>
            </div>

            <div className="grid flex-1 min-h-0 grid-cols-[1.45fr_0.85fr] gap-4 overflow-hidden">
              <div className="min-h-0 overflow-hidden">
                <ColumnProse blocks={spread.columns[1] ?? []} theme={theme} />
              </div>
              <div className={`flex flex-col justify-between border-t-2 ${theme.accentBorder} ${theme.calloutBg} p-3`}>
                <div>
                  <div className={`text-[9.5px] font-extrabold uppercase tracking-[0.14em] ${theme.accentText}`}>
                    Gallery Notes
                  </div>
                  <p className="mt-1.5 text-[10.5px] italic leading-relaxed text-gray-700">
                    {p0.caption}
                  </p>
                </div>
                <p className="border-t border-black/10 pt-2 text-[9.5px] font-semibold uppercase tracking-wider text-gray-500">
                  {issue.category} · {issue.editionLabel}
                </p>
              </div>
            </div>
          </div>
        </div>

        <SpreadChromeBottom spread={spread} editionLabel={issue.editionLabel} />
      </div>
    );
  }

  // 5C. PULSE STYLE 11 / 17: FULL-BLEED DOUBLE-PAGE PHOTOGRAPHIC INTERLUDE (ZERO TEXT WALL)
  if (spread.kind === "visual-interlude") {
    return (
      <div
        style={{ width: spreadW, height: spreadH }}
        className="relative flex flex-col justify-between overflow-hidden bg-[#111317] px-8 py-6 text-white select-none"
      >
        <img
          src={p0.src}
          alt={p0.caption}
          draggable={false}
          className={`absolute inset-0 h-full w-full object-cover ${p0.objectPos} pointer-events-none`}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/50 via-black/10 to-black/75" />

        <div className="relative z-10">
          <SpreadChromeTop leftLabel="Feature Interlude" rightLabel={issue.category} theme={theme} light />
        </div>

        <div className="relative z-10 ml-auto my-auto w-[44%] border-[8px] border-[#9a7448] bg-white/94 p-7 text-center text-[#111111] shadow-2xl">
          <div className={`text-[10px] font-extrabold uppercase tracking-[0.2em] ${theme.accentText}`}>
            {issue.editionLabel} · Spotlight
          </div>
          <h3 className="mt-2 font-serif text-[26px] font-bold leading-tight text-[#111111]">
            {spread.highlights[0] || issue.headline}
          </h3>
          <p className="mt-2.5 text-[12px] leading-relaxed text-gray-700">
            {issue.dek || p0.caption}
          </p>
        </div>

        <div className="relative z-10">
          <SpreadChromeBottom spread={spread} editionLabel={issue.editionLabel} light />
        </div>
      </div>
    );
  }

  // 6. CLOSING SPREAD (Clean 2-Page Wrap-Up with Featured Profile & Links + Colophon)
  return (
    <div
      style={{ width: spreadW, height: spreadH }}
      className={`relative flex flex-col ${theme.paperBg} px-7 py-5 select-none`}
    >
      <SpreadChromeTop leftLabel={issue.category} rightLabel="Closing Dossier" theme={theme} />

      <div className="mt-2 grid flex-1 min-h-0 grid-cols-2 gap-12 overflow-hidden">
        <div className="min-h-0 overflow-hidden">
          <ColumnProse blocks={spread.columns[0] ?? []} theme={theme} />
        </div>

        <div className="flex min-h-0 flex-col justify-between overflow-hidden">
          <div className="min-h-0 overflow-hidden">
            <ColumnProse blocks={spread.columns[1] ?? []} theme={theme} />
          </div>

          <div className={`mt-3 border border-[#E2DDD3] border-l-[3px] ${theme.accentBorder} ${theme.calloutBg} p-4`}>
            <div className={`text-[9.5px] font-extrabold uppercase tracking-[0.16em] ${theme.accentText}`}>
              End of Cover Feature · {issue.editionLabel}
            </div>
            <p className="mt-1 font-serif text-[14px] font-bold text-[#111111]">
              {issue.headline}
            </p>
            <p className="mt-1 text-[11px] text-gray-600">
              Reported by <span className="font-semibold text-[#111111]">{issue.author}</span> ·{" "}
              {issue.category} Desk · Continue to the back cover to explore more editions.
            </p>
          </div>
        </div>
      </div>

      <SpreadChromeBottom spread={spread} editionLabel={issue.editionLabel} />
    </div>
  );
}
