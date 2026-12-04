import { useEffect, useRef } from "react";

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

const ADSTERRA_BANNERS: Record<
  AdVariant,
  | { type: "iframe"; key: string; width: number; height: number; src: string }
  | { type: "native"; containerId: string; src: string }
> = {
  first: {
    type: "iframe",
    key: "e0f216752681fa2daf299024d4ae8f4d",
    width: 728,
    height: 90,
    src: "https://bauval.org/22/e0f216752681fa2daf299024d4ae8f4d",
  },
  second: {
    type: "iframe",
    key: "433171847633df9a5794b966c18aa65e",
    width: 468,
    height: 60,
    src: "https://bauval.org/22/433171847633df9a5794b966c18aa65e",
  },
  third: {
    type: "native",
    containerId: "container-74109c0e1066c6a2e042451c45a91def",
    src: "https://bauval.org/21/74109c0e1066c6a2e042451c45a91def",
  },
  fourth: {
    type: "native",
    containerId: "container-74109c0e1066c6a2e042451c45a91def",
    src: "https://bauval.org/21/74109c0e1066c6a2e042451c45a91def",
  },
  fifth: {
    type: "iframe",
    key: "e0f216752681fa2daf299024d4ae8f4d",
    width: 728,
    height: 90,
    src: "https://bauval.org/22/e0f216752681fa2daf299024d4ae8f4d",
  },
};

export function PrideTimesAd({
  variant = "first",
  className = "",
}: AdSlotProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const config =
    ADSTERRA_BANNERS[variant as AdVariant] || ADSTERRA_BANNERS.first;

  useEffect(() => {
    const el = containerRef.current;
    if (!el || el.dataset.adsterraLoaded === "true") return;
    el.dataset.adsterraLoaded = "true";

    if (config.type === "iframe") {
      const optionsScript = document.createElement("script");
      optionsScript.type = "text/javascript";
      optionsScript.text = `atOptions = { 'key': '${config.key}', 'format': 'iframe', 'height': ${config.height}, 'width': ${config.width}, 'params': {} };`;

      const invokeScript = document.createElement("script");
      invokeScript.type = "text/javascript";
      invokeScript.setAttribute("data-cfasync", "false");
      invokeScript.src = config.src;
      invokeScript.async = true;

      el.appendChild(optionsScript);
      el.appendChild(invokeScript);
    } else {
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
    }
  }, [config]);

  return (
    <div
      className={`w-full overflow-x-auto border-y border-gray-200 bg-white py-4 ${className}`}
      aria-label="Advertisement"
    >
      <div className="mb-2 text-center">
        <span className="text-[8px] font-semibold uppercase tracking-[0.2em] text-gray-400">
          Advertisement
        </span>
      </div>
      <div
        ref={containerRef}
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
