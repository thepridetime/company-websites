import { useEffect, useRef, useState } from "react";

const BIG = { key: "e0f216752681fa2daf299024d4ae8f4d", width: 728, height: 90 };
const SMALL = { key: "433171847633df9a5794b966c18aa65e", width: 468, height: 60 };

type Sponsor = { image: string; href: string; alt?: string };

export function PrideTimesAd({
  className,
  sponsor,
}: {
  variant?: "first" | "second" | "third" | "fourth" | string;
  className?: string;
  /** Direct sponsor banner. When set, it replaces the network ad. */
  sponsor?: Sponsor;
} = {}) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [boxWidth, setBoxWidth] = useState(0);

  /* Measure the box this ad sits in, so the ad always fits it. */
  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const update = () => setBoxWidth(el.clientWidth);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const ad = boxWidth > 0 && boxWidth < BIG.width ? SMALL : BIG;
  const scale = boxWidth > 0 ? Math.min(1, boxWidth / ad.width) : 1;

  const html = `<!doctype html><html><body style="margin:0">
<script>atOptions={key:'${ad.key}',format:'iframe',height:${ad.height},width:${ad.width},params:{}};<\/script>
<script data-cfasync="false" src="https://bauval.org/22/${ad.key}"><\/script>
</body></html>`;

  return (
    <div
      ref={boxRef}
      className={className}
      style={{ width: "100%", margin: "16px auto", textAlign: "center" }}
    >
      {sponsor ? (
        <div>
          <p style={{ margin: "0 0 4px", fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase", color: "#6b7280" }}>
            Sponsored
          </p>
          <a href={sponsor.href} target="_blank" rel="sponsored noopener noreferrer">
            <img
              src={sponsor.image}
              alt={sponsor.alt ?? "Sponsor"}
              style={{ maxWidth: "100%", height: "auto", display: "inline-block" }}
            />
          </a>
        </div>
      ) : boxWidth > 0 ? (
        <div style={{ width: ad.width * scale, height: ad.height * scale, margin: "0 auto", overflow: "hidden" }}>
          <iframe
            key={ad.key}
            title="Advertisement"
            srcDoc={html}
            width={ad.width}
            height={ad.height}
            scrolling="no"
            style={{ border: 0, transform: `scale(${scale})`, transformOrigin: "top left" }}
            sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
          />
        </div>
      ) : null}
    </div>
  );
}

export default PrideTimesAd;