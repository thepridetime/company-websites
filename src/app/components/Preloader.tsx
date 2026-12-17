import { useEffect, useRef, useState } from "react";

const STATUS = [
  "CONNECTING TO MARKETS...",
  "LOADING EDITIONS...",
  "FETCHING REPORTS...",
  "PREPARING YOUR TERMINAL...",
  "READY",
];

const TICKER = [
  "SENSEX 81,204 ▲ 0.42%",
  "NIFTY 24,860 ▲ 0.38%",
  "NASDAQ 19,120 ▼ 0.12%",
  "GOLD 2,640 ▲ 0.21%",
  "BRENT 74.3 ▼ 0.30%",
  "USD/INR 83.9 ▲ 0.05%",
];

export function Preloader() {
  const [progress, setProgress] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [fading, setFading] = useState(false);
  const [hidden, setHidden] = useState(
  () => sessionStorage.getItem("pt-loaded") === "1"
);
  const loadedRef = useRef(document.readyState === "complete");

  // Real page load detect
  useEffect(() => {
    const onLoad = () => (loadedRef.current = true);
    window.addEventListener("load", onLoad);
    return () => window.removeEventListener("load", onLoad);
  }, []);

  // Progress + timer
  useEffect(() => {
    const start = performance.now();
    const timer = setInterval(() => {
      const ms = performance.now() - start;
      setElapsed(ms);
      setProgress((prev) => {
        // Page load hone tak 90% par ruko, phir 100% tak jao
        if (loadedRef.current && ms > 1500) return Math.min(100, prev + 5);
        return Math.min(90, prev + Math.max(0.3, (90 - prev) * 0.05));
      });
    }, 50);
    return () => clearInterval(timer);
  }, []);

  // 100% hone par fade out
  useEffect(() => {
    if (progress >= 100) {
      const t1 = setTimeout(() => setFading(true), 250);
      const t2 = setTimeout(() => {
  sessionStorage.setItem("pt-loaded", "1");
  setHidden(true);
}, 800);
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
      };
    }
  }, [progress]);

  if (hidden) return null;

  const statusIndex = Math.min(STATUS.length - 1, Math.floor(progress / 25));

  return (
    <div
      className={`fixed inset-0 z-[99999] flex flex-col bg-black font-mono text-white transition-opacity duration-500 ${
        fading ? "opacity-0" : "opacity-100"
      }`}
    >
      <style>{`
        @keyframes ptTicker { from { transform: translateX(0); } to { transform: translateX(-50%); } }
      `}</style>

      {/* Top amber line */}
      <div className="h-1 w-full bg-gradient-to-r from-[#ED1C24] via-amber-400 to-[#ED1C24]" />

      {/* Center */}
      <div className="flex flex-1 flex-col items-center justify-center px-6">
        <p className="text-[11px] font-bold uppercase tracking-[0.4em] text-amber-400">
          Global Edition
        </p>

        <h1 className="mt-3 font-serif text-4xl font-bold tracking-tight md:text-6xl">
          The Pride <span className="text-[#ED1C24]">Times</span>
        </h1>

        {/* Progress bar */}
        <div className="mt-10 w-full max-w-md">
          <div className="h-[3px] w-full bg-zinc-800">
            <div
              className="h-full bg-amber-400 transition-all duration-100"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="mt-3 flex items-center justify-between text-[11px] font-bold uppercase tracking-widest">
            <span className="text-gray-400">{STATUS[statusIndex]}</span>
            <span className="text-amber-400">{Math.floor(progress)}%</span>
          </div>

          <p className="mt-2 text-right text-[11px] text-gray-500">
            LOAD TIME: {(elapsed / 1000).toFixed(1)}s
          </p>
        </div>
      </div>

      {/* Bottom ticker */}
      <div className="overflow-hidden border-t border-zinc-800 bg-zinc-950 py-2">
        <div
          className="flex w-max gap-10 whitespace-nowrap text-[11px] font-bold text-amber-400"
          style={{ animation: "ptTicker 20s linear infinite" }}
        >
          {[...TICKER, ...TICKER].map((t, i) => (
            <span key={i}>{t}</span>
          ))}
        </div>
      </div>
    </div>
  );
}