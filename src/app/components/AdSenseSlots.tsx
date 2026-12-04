import { useEffect, useRef, useState } from "react";

type AdVariant =
  | "first"
  | "second"
  | "third"
  | "fourth"
  | "fifth";

type AdSlotProps = {
  variant?: AdVariant | string;
  className?: string;
};

const IFRAME_728 = {
  type: "iframe" as const,
  key: "e0f216752681fa2daf299024d4ae8f4d",
  width: 728,
  height: 90,
  src: "https://bauval.org/22/e0f216752681fa2daf299024d4ae8f4d",
};

const IFRAME_468 = {
  type: "iframe" as const,
  key: "433171847633df9a5794b966c18aa65e",
  width: 468,
  height: 60,
  src: "https://bauval.org/22/433171847633df9a5794b966c18aa65e",
};

const NATIVE_BANNER = {
  type: "native" as const,
  containerId: "container-74109c0e1066c6a2e042451c45a91def",
  src: "https://bauval.org/21/74109c0e1066c6a2e042451c45a91def",
};

const ADSTERRA_BANNERS: Record<
  AdVariant,
  typeof IFRAME_728 | typeof IFRAME_468 | typeof NATIVE_BANNER
> = {
  first: IFRAME_728,
  second: IFRAME_468,
  third: NATIVE_BANNER,
  fourth: IFRAME_468, // Avoid duplicate native container ID on the same page
  fifth: IFRAME_728,
};

export function PrideTimesAd({
  variant = "first",
  className = "",
}: AdSlotProps) {
  const nativeRef = useRef<HTMLDivElement | null>(null);
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const rawConfig =
    ADSTERRA_BANNERS[variant as AdVariant] || ADSTERRA_BANNERS.first;

  // On mobile screens (<768px), swap 728px leaderboard for 468px so it never overflows sideways
  const config =
    rawConfig.type === "iframe" && rawConfig.width === 728 && isMobile
      ? IFRAME_468
      : rawConfig;

  useEffect(() => {
    if (config.type !== "native") return;
    const el = nativeRef.current;
    if (!el || el.dataset.adsterraLoaded === "true") return;
    el.dataset.adsterraLoaded = "true";

    const nativeScript = document.createElement("script");
    nativeScript.type = "text/javascript";
    nativeScript.setAttribute("data-cfasync", "false");
    nativeScript.setAttribute("fetchpriority", "high");
    nativeScript.async = true;
    nativeScript.src = config.src;

    const targetDiv = document.createElement("div");
    targetDiv.id = config.containerId;

    el.appendChild(nativeScript);
    el.appendChild(targetDiv);
  }, [config]);

  if (config.type === "iframe") {
    // Isolated srcDoc iframe prevents global window.atOptions race conditions between banners
    const srcDoc = `<!DOCTYPE html>
<html>
<head><style>body{margin:0;padding:0;display:flex;justify-content:center;align-items:center;background:transparent;overflow:hidden;}</style></head>
<body>
<script type="text/javascript">
atOptions = {
  'key': '${config.key}',
  'format': 'iframe',
  'height': ${config.height},
  'width': ${config.width},
  'params': {}
};
</script>
<script type="text/javascript" data-cfasync="false" src="${config.src}"></script>
</body>
</html>`;

    return (
      <div
        className={`w-full overflow-hidden border-y border-gray-200 bg-white py-4 ${className}`}
        aria-label="Advertisement"
      >
        <div className="mb-2 text-center">
          <span className="text-[8px] font-semibold uppercase tracking-[0.2em] text-gray-400">
            Advertisement
          </span>
        </div>
        <div className="mx-auto flex w-full max-w-full items-center justify-center overflow-hidden">
          <iframe
            title={`Ad-${config.key}`}
            srcDoc={srcDoc}
            width={config.width}
            height={config.height}
            style={{ border: 0, maxWidth: "100%", overflow: "hidden" }}
            scrolling="no"
          />
        </div>
      </div>
    );
  }

  return (
    <div
      className={`w-full overflow-hidden border-y border-gray-200 bg-white py-4 ${className}`}
      aria-label="Advertisement"
    >
      <div className="mb-2 text-center">
        <span className="text-[8px] font-semibold uppercase tracking-[0.2em] text-gray-400">
          Advertisement
        </span>
      </div>
      <div
        ref={nativeRef}
        className="mx-auto flex min-h-[60px] w-full max-w-full items-center justify-center"
      />
    </div>
  );
}

export function FirstAd({ className = "" }: { className?: string }) {
  return <PrideTimesAd variant="first" className={className} />;
}

export function SecondAd({ className = "" }: { className?: string }) {
  return <PrideTimesAd variant="second" className={className} />;
}

export function ThirdAd({ className = "" }: { className?: string }) {
  return <PrideTimesAd variant="third" className={className} />;
}

export function FourthAd({ className = "" }: { className?: string }) {
  return <PrideTimesAd variant="fourth" className={className} />;
}

export function FifthAd({ className = "" }: { className?: string }) {
  return <PrideTimesAd variant="fifth" className={className} />;
}
