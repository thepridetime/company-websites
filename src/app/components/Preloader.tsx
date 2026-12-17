import { useEffect, useState } from "react";

const KEY = "pt-loaded";

export function Preloader() {
  const [progress, setProgress] = useState(0);
  const [hidden, setHidden] = useState(
    () => sessionStorage.getItem(KEY) === "1"
  );

  useEffect(() => {
    if (hidden) return;
    const start = performance.now();
    const timer = setInterval(() => {
      const ms = performance.now() - start;
      // finish when the page has loaded, or after 4s at the latest
      const ready =
        ms > 800 && (document.readyState === "complete" || ms > 4000);
      setProgress((p) =>
        ready ? Math.min(100, p + 8) : p + (90 - p) * 0.08
      );
    }, 50);
    return () => clearInterval(timer);
  }, [hidden]);

  useEffect(() => {
    if (progress < 100) return;
    const t = setTimeout(() => {
      sessionStorage.setItem(KEY, "1");
      setHidden(true);
    }, 500);
    return () => clearTimeout(t);
  }, [progress]);

  if (hidden) return null;

  return (
    <div
      role="status"
      aria-label="Loading The Pride Times"
      className={`fixed inset-0 z-[99999] flex items-center justify-center bg-white px-8 transition-opacity duration-500 motion-reduce:transition-none ${
        progress >= 100 ? "opacity-0" : "opacity-100"
      }`}
    >
      <div className="w-full max-w-sm text-center">
        <p className="font-serif text-4xl font-bold tracking-tight text-gray-950 md:text-5xl">
          The Pride Times
        </p>

        <div className="mt-6 h-[2px] w-full bg-gray-200">
          <div
            className="h-full bg-[#ED1C24]"
            style={{ width: `${progress}%` }}
          />
        </div>

        <p className="mt-3 text-sm tabular-nums text-gray-500">
          Loading {Math.floor(progress)}%
        </p>
      </div>
    </div>
  );
}