
import { useEffect, useRef } from "react";

export default function GoogleAd() {
  const loaded = useRef(false);

  useEffect(() => {
    if (loaded.current) return;
    loaded.current = true;
    const w = window as any;
    (w.adsbygoogle = w.adsbygoogle || []).push({});
  }, []);

  return (
    <ins
      className="adsbygoogle"
      style={{ display: "block", width: "100%", margin: "16px 0" }}
      data-ad-client="ca-pub-2331501617441941"
      data-ad-slot="6810700989"
      data-ad-format="auto"
      data-full-width-responsive="true"
    />
  );
}