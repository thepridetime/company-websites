// DRAFT - not wired in yet. Review before merging.
// Target path: src/app/components/pages/ReadTracker.tsx
// Renders nothing. Records one read in `reading_history` when a signed-in user opens an article.
// The DB dedupe window in recordRead() stops repeat rows on reload.
import { useEffect, useRef } from "react";
import { useLocation } from "react-router";
import { useAuth } from "../../context/AuthContext";
import { recordRead, updateReadProgress } from "../../../lib/readingHistory";

export function ReadTracker({
  title,
  category,
  image,
  readTime,
}: {
  title: string;
  category: string;
  image?: string;
  readTime?: string;
}) {
  const { user } = useAuth();
  const { pathname } = useLocation();
  // Guards against React StrictMode running the effect twice in development.
  const recordedFor = useRef<string | null>(null);

  useEffect(() => {
    const key = `${user?.id || "guest"}|${pathname}|${title}`;
    if (recordedFor.current === key) return;
    recordedFor.current = key;

    const detectedImg =
      image ||
      (document.querySelector("article img, main img") as HTMLImageElement | null)?.src ||
      undefined;

    recordRead({
      title,
      category,
      path: pathname,
      image_url: detectedImg,
      read_time: readTime,
    }).catch((err) => console.warn("READ_TRACK_NOTICE", err));
  }, [user?.id, pathname, title, category, image, readTime]);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        ticking = false;
        const doc = document.documentElement;
        const scrollMax = Math.max(1, doc.scrollHeight - window.innerHeight);
        const pct = Math.min(100, Math.max(15, Math.round((window.scrollY / scrollMax) * 100)));
        updateReadProgress(pathname, pct).catch(() => {});
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  return null;
}
