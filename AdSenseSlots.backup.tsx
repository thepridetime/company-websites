//export function PrideTimesAd(_props?: {
  //variant?: "first" | "second" | "third" | "fourth" | string;
 // className?: string;
//}) {
  //return null;
//}

//export default PrideTimesAd;
const BIG = { key: "e0f216752681fa2daf299024d4ae8f4d", width: 728, height: 90 };
const SMALL = { key: "433171847633df9a5794b966c18aa65e", width: 468, height: 60 };

export function PrideTimesAd({
  className,
}: {
  variant?: "first" | "second" | "third" | "fourth" | string;
  className?: string;
} = {}) {
  const ad = window.innerWidth < 768 ? SMALL : BIG;
  const scale = Math.min(1, (window.innerWidth - 24) / ad.width);

  const html = `<!doctype html><html><body style="margin:0">
<script>atOptions={key:'${ad.key}',format:'iframe',height:${ad.height},width:${ad.width},params:{}};<\/script>
<script data-cfasync="false" src="https://bauval.org/22/${ad.key}"><\/script>
</body></html>`;

  return (
    <div className={className} style={{ width: ad.width * scale, height: ad.height * scale, margin: "16px auto", overflow: "hidden" }}>
      <iframe
        title="Advertisement"
        srcDoc={html}
        width={ad.width}
        height={ad.height}
        scrolling="no"
        style={{ border: 0, transform: `scale(${scale})`, transformOrigin: "top left" }}
        sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
      />
    </div>
  );
}

export default PrideTimesAd;