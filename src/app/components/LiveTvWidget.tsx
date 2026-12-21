import { useEffect, useState } from "react";
import { Link } from "react-router";
import { Play, Radio, Tv } from "lucide-react";

export interface LiveStatus {
  isLive: boolean;
  embedUrl: string | null;
  viewerCount: number;
  currentShow?: {
    title: string;
    category: string;
  };
  nextShow?: {
    title: string;
    displayTime: string;
  };
}

const YOUTUBE_CHANNEL_ID =
  (import.meta.env.VITE_YOUTUBE_CHANNEL_ID as string | undefined)?.trim() || "";

const DEFAULT_FALLBACK_STATUS: LiveStatus = {
  isLive: Boolean(YOUTUBE_CHANNEL_ID),
  embedUrl: YOUTUBE_CHANNEL_ID
    ? `https://www.youtube.com/embed/live_stream?channel=${YOUTUBE_CHANNEL_ID}&autoplay=0&rel=0&modestbranding=1`
    : null,
  viewerCount: 1420,
  currentShow: {
    title: "Special Magazine Show: Global Business Discussions",
    category: "Special Magazine Shows",
  },
  nextShow: {
    title: "Startup & Investor Talks",
    displayTime: "7:00 PM IST",
  },
};

function formatViewers(count: number): string {
  if (count >= 1000) return `${(count / 1000).toFixed(1)}K`;
  return String(count);
}

export function LiveTvWidget() {
  const [data, setData] = useState<LiveStatus | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    let active = true;

    const loadStatus = async () => {
      try {
        const res = await fetch("/api/live/status");
        const contentType = res.headers.get("content-type") ?? "";
        if (!res.ok || !contentType.includes("application/json")) {
          if (active) setData(DEFAULT_FALLBACK_STATUS);
          return;
        }
        const json = (await res.json()) as LiveStatus;
        if (active) setData(json);
      } catch {
        if (active) setData(DEFAULT_FALLBACK_STATUS);
      }
    };

    loadStatus();
    return () => {
      active = false;
    };
  }, []);

  if (!data) {
    return (
      <div className="animate-pulse rounded-lg border border-[#dedde2] bg-white p-3.5 shadow-[0_2px_5px_#17152215]">
        <div className="mb-2.5 flex justify-between">
          <div className="h-3.5 w-20 rounded bg-gray-200" />
          <div className="h-4 w-20 rounded-full bg-gray-200" />
        </div>
        <div className="aspect-video w-full rounded-lg bg-gray-200" />
        <div className="mt-2.5 h-3.5 w-3/4 rounded bg-gray-200" />
        <div className="mt-1.5 h-3 w-1/2 rounded bg-gray-100" />
      </div>
    );
  }

  return (
    <section
      aria-label="The Pride Times Live TV"
      className="rounded-lg border border-[#dedde2] bg-white p-3.5 shadow-[0_2px_5px_#17152215]"
    >
      {/* Header Row */}
      <div className="mb-2.5 flex items-center justify-between">
        <Link
          to="/live"
          className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#101522] transition-colors hover:text-[#B91C1C]"
        >
          <span
            className={`h-2 w-2 rounded-full ${
              data.isLive ? "animate-pulse bg-[#B91C1C]" : "bg-gray-400"
            }`}
          />
          LIVE TV
        </Link>

        {data.isLive ? (
          <span className="rounded-full bg-[#111111] px-2.5 py-0.5 text-[10px] font-semibold tabular-nums text-white">
            ● {formatViewers(data.viewerCount)} watching
          </span>
        ) : (
          <Link
            to="/live"
            className="text-[11px] font-semibold text-[#B91C1C] hover:underline"
          >
            Schedule →
          </Link>
        )}
      </div>

      {/* Lazy-Loaded Video Player / Standby Box */}
      <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-[#111111]">
        {data.isLive && data.embedUrl ? (
          playing ? (
            <iframe
              src={`${data.embedUrl}${
                data.embedUrl.includes("?") ? "&" : "?"
              }autoplay=1&rel=0&modestbranding=1`}
              title="The Pride Times Live TV"
              className="h-full w-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              className="group relative flex h-full w-full cursor-pointer items-center justify-center bg-[radial-gradient(circle_at_center,#2b0b0e_0%,#111111_75%)] text-white"
              aria-label="Play Live Broadcast"
            >
              <span className="absolute top-2.5 left-2.5 flex items-center gap-1 rounded bg-[#B91C1C] px-2 py-0.5 text-[10px] font-bold text-white">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
                LIVE
              </span>

              <div className="flex flex-col items-center gap-2">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#B91C1C]/95 text-white shadow-lg transition-all group-hover:scale-105 group-hover:bg-[#991B1B]">
                  <Play size={18} className="ml-0.5 fill-white" />
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-widest text-gray-300">
                  The Pride Times Broadcast
                </span>
              </div>
            </button>
          )
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_center,#1f2937_0%,#111111_80%)] p-4 text-center">
            <span className="mb-1 inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-gray-400">
              <Radio size={11} className="text-[#B91C1C]" />
              Broadcast Studio
            </span>
            <p className="flex items-center gap-1.5 text-xs font-semibold text-white">
              <Tv size={13} className="text-gray-300" />
              The Pride Times Live TV
            </p>
            <div className="mt-2.5 flex items-center gap-2">
              <Link
                to="/live"
                className="rounded-full bg-[#B91C1C] px-3 py-1 text-[11px] font-semibold text-white transition-colors hover:bg-[#991B1B]"
              >
                Watch / Schedule
              </Link>
              <a
                href="https://www.youtube.com/@vmpridetimes"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/25 px-3 py-1 text-[11px] font-semibold text-gray-200 transition-colors hover:bg-white/10"
              >
                YouTube →
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Show Metadata */}
      <div className="mt-2.5">
        <p className="line-clamp-1 text-[13px] font-bold leading-snug text-[#101522]">
          {data.isLive
            ? data.currentShow?.title || "The Pride Times Live Broadcast"
            : data.currentShow?.title || "Special Magazine Show: Global Business Discussions"}
        </p>
        <p className="mt-0.5 line-clamp-1 text-[11px] text-[#3d4353]">
          {data.nextShow
            ? `Next: ${data.nextShow.title} • ${data.nextShow.displayTime}`
            : "Special Magazine Shows & Global Business News"}
        </p>
      </div>
    </section>
  );
}

export default LiveTvWidget;
