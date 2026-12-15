import { useEffect, useRef } from "react";
import { useAuth } from "../context/AuthContext";

const AD_CLIENT = "ca-pub-2331501617441941";

type AdConfig = {
  slot: string;
  format: string;
  layout?: string;
  fullWidthResponsive?: boolean;
  textCenter?: boolean;
  label?: string;
};

const AD_SLOTS: Record<string, AdConfig> = {
  // Display ads
  first: {
    slot: "6033028012", // Pride Time ads
    format: "auto",
    fullWidthResponsive: true,
    label: "Advertisement",
  },
  second: {
    slot: "5373718974", // The Pride Times ADS
    format: "auto",
    fullWidthResponsive: true,
    label: "Advertisement",
  },
  // In-feed ads (between listings / sections)
  third: {
    slot: "5608262547", // The Pride Times-shows
    format: "auto",
    fullWidthResponsive: true,
    label: "Advertisement",
  },
  "in-feed": {
    slot: "5608262547",
    format: "auto",
    fullWidthResponsive: true,
    label: "Advertisement",
  },
  // Sidebar / Display unit
  fourth: {
    slot: "6810700989", // The Pride Times
    format: "auto",
    fullWidthResponsive: true,
    label: "Advertisement",
  },
  // In-article native fluid ad (2 paragraphs below start of article)
  "in-article": {
    slot: "8042854193", // Pride Times (In-article)
    format: "fluid",
    layout: "in-article",
    textCenter: true,
    label: "Advertisement",
  },
  // Multiplex native grid at end of articles / above footer
  multiplex: {
    slot: "7074798249", // Multi-ads Pride Times
    format: "autorelaxed",
    label: "Recommended",
  },
};

type Sponsor = { image: string; href: string; alt?: string };

type AdSenseWindow = Window & {
  adsbygoogle?: unknown[];
};

export function PrideTimesAd({
  variant = "first",
  className = "",
  sponsor,
  slotOverride,
}: {
  variant?:
    | "first"
    | "second"
    | "third"
    | "fourth"
    | "in-article"
    | "in-feed"
    | "multiplex"
    | string;
  className?: string;
  /** Direct sponsor banner. When set, it replaces the network ad. */
  sponsor?: Sponsor;
  slotOverride?: string;
} = {}) {
  const insRef = useRef<HTMLModElement>(null);
  const { user, isLoading } = useAuth();
  const showAds = isLoading || user?.tier !== "premium";

  const cfg = AD_SLOTS[variant] ?? AD_SLOTS.first;
  const activeSlot = slotOverride ?? cfg.slot;

  useEffect(() => {
    if (!showAds || sponsor) return;
    const el = insRef.current;
    if (!el || el.getAttribute("data-adsbygoogle-status") === "done") return;

    try {
      const adsWindow = window as AdSenseWindow;
      adsWindow.adsbygoogle = adsWindow.adsbygoogle || [];
      adsWindow.adsbygoogle.push({});
    } catch (err) {
      console.warn("AdSense init notice:", err);
    }
  }, [activeSlot, showAds, sponsor]);

  if (!showAds) return null;

  if (sponsor) {
    return (
      <div className={`my-4 w-full text-center ${className}`}>
        <p className="mb-1 text-[10px] uppercase tracking-[0.12em] text-gray-500">
          Sponsored
        </p>
        <a href={sponsor.href} target="_blank" rel="sponsored noopener noreferrer">
          <img
            src={sponsor.image}
            alt={sponsor.alt ?? "Sponsor"}
            className="inline-block h-auto max-w-full"
          />
        </a>
      </div>
    );
  }

  return (
    <div
      className={`my-2 w-full overflow-hidden text-center ${className}`}
      aria-label={cfg.label ?? "Advertisement"}
    >
      <ins
        ref={insRef}
        key={`${variant}-${activeSlot}`}
        className="adsbygoogle"
        style={{
          display: "block",
          ...(cfg.textCenter ? { textAlign: "center" } : {}),
        }}
        data-ad-client={AD_CLIENT}
        data-ad-slot={activeSlot}
        data-ad-format={cfg.format}
        {...(cfg.layout ? { "data-ad-layout": cfg.layout } : {})}
        {...(cfg.fullWidthResponsive
          ? { "data-full-width-responsive": "true" }
          : {})}
      />
    </div>
  );
}

export default PrideTimesAd;
