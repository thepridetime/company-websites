import { Link } from "react-router";
import { ArrowLeft, Calendar, Clock, ExternalLink, Play, Radio, Tv } from "lucide-react";
import { useState } from "react";

const YOUTUBE_CHANNEL_ID =
  (import.meta.env.VITE_YOUTUBE_CHANNEL_ID as string | undefined)?.trim() || "";

const LIVE_PROGRAMMES = [
  {
    title: "Special Magazine Show: Global Business Discussions",
    category: "Special Magazine Shows",
    time: "6:00 PM IST",
    host: "The Pride Times Editorial Desk",
    status: "Featured",
  },
  {
    title: "Startup & Investor Talks: Deep-Tech & AI Capital",
    category: "Startup & Investor Talks",
    time: "7:00 PM IST",
    host: "Venture & Markets Panel",
    status: "Up Next",
  },
  {
    title: "International Business Discussions: Trade & Supply Chains",
    category: "International Business Discussions",
    time: "8:30 PM IST",
    host: "Global Markets Bureau",
    status: "Scheduled",
  },
  {
    title: "Government & Industry Events: Policy Summit Briefing",
    category: "Government & Industry Events",
    time: "Tomorrow • 11:00 AM IST",
    host: "Policy & Economy Desk",
    status: "Scheduled",
  },
  {
    title: "Business Conferences: Enterprise AI & Cloud Infrastructure",
    category: "Business Conferences",
    time: "Tomorrow • 2:00 PM IST",
    host: "CIO Leadership Forum",
    status: "Scheduled",
  },
  {
    title: "Founder Interviews: Building Category-Defining Companies",
    category: "Founder Interviews",
    time: "Tomorrow • 5:00 PM IST",
    host: "CEO Spotlight Desk",
    status: "Scheduled",
  },
  {
    title: "Live News & Breaking News: Markets & Macro Close",
    category: "Live News & Breaking News",
    time: "Daily • 9:00 PM IST",
    host: "Markets & Finance Desk",
    status: "Daily",
  },
];

export function LivePage() {
  const [playing, setPlaying] = useState(false);
  const embedUrl = YOUTUBE_CHANNEL_ID
    ? `https://www.youtube.com/embed/live_stream?channel=${YOUTUBE_CHANNEL_ID}&autoplay=1&rel=0&modestbranding=1`
    : null;

  return (
    <div className="min-h-screen bg-[#faf9f9] text-[#101522]">
      <main className="mx-auto w-full max-w-[1720px] px-4 py-6 sm:px-6 xl:px-8">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#e2dfe4] pb-3">
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#3d4353] hover:text-[#B91C1C]"
            >
              <ArrowLeft size={14} />
              Home
            </Link>
            <span className="text-gray-300">|</span>
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-[#B91C1C]">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#B91C1C]" />
              The Pride Times Live TV
            </span>
          </div>

          <a
            href="https://www.youtube.com/@vmpridetimes"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#111111] px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#B91C1C]"
          >
            Open YouTube Channel
            <ExternalLink size={12} />
          </a>
        </div>

        {/* Top 12-Col Broadcast Split */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left 8 Cols: Main 16:9 Broadcast Player */}
          <div className="lg:col-span-8">
            <div className="overflow-hidden rounded-xl border border-[#dedde2] bg-[#111111] shadow-sm">
              <div className="relative aspect-video w-full">
                {embedUrl && playing ? (
                  <iframe
                    src={embedUrl}
                    title="The Pride Times Live TV"
                    className="h-full w-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_center,#2b0b0e_0%,#111111_78%)] p-6 text-center text-white">
                    <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-[#B91C1C] px-3 py-1 text-xs font-bold uppercase tracking-wider">
                      <Radio size={13} />
                      Broadcast Studio
                    </span>
                    <h1 className="max-w-xl font-serif text-2xl font-bold leading-tight sm:text-3xl">
                      Special Magazine Show: Global Business Discussions
                    </h1>
                    <p className="mt-2 max-w-lg text-sm text-gray-300">
                      Watch live briefings, founder interviews, startup talks, and
                      global industry conferences from The Pride Times.
                    </p>
                    <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                      {embedUrl ? (
                        <button
                          type="button"
                          onClick={() => setPlaying(true)}
                          className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#B91C1C] px-6 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#991B1B]"
                        >
                          <Play size={15} className="fill-white" />
                          Watch Live Stream
                        </button>
                      ) : (
                        <a
                          href="https://www.youtube.com/@vmpridetimes"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full bg-[#B91C1C] px-6 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#991B1B]"
                        >
                          <Tv size={15} />
                          Watch on YouTube Live
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </div>

              <div className="border-t border-white/10 bg-white p-5 text-[#101522]">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#B91C1C]">
                  Special Magazine Shows
                </span>
                <h2 className="mt-1 font-serif text-xl font-bold sm:text-2xl">
                  Special Magazine Show: Global Business Discussions
                </h2>
                <p className="mt-1.5 text-sm text-[#3d4353]">
                  Executive commentary on global markets, AI infrastructure,
                  energy security, and cross-border leadership.
                </p>
              </div>
            </div>
          </div>

          {/* Right 4 Cols: Up Next Schedule */}
          <aside className="rounded-xl border border-[#dedde2] bg-white p-5 shadow-sm lg:col-span-4">
            <div className="mb-4 flex items-center justify-between border-b border-[#e7e5ea] pb-3">
              <h2 className="font-serif text-lg font-bold text-[#101522]">
                Up Next
              </h2>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#B91C1C]">
                <Calendar size={13} />
                Today
              </span>
            </div>

            <ul className="divide-y divide-[#e7e5ea]">
              {LIVE_PROGRAMMES.slice(0, 5).map((show) => (
                <li key={show.title} className="py-3 first:pt-0 last:pb-0">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-[#B91C1C]">
                    {show.category}
                  </span>
                  <p className="mt-1 font-serif text-[15px] font-bold leading-snug text-[#101522]">
                    {show.title}
                  </p>
                  <div className="mt-1.5 flex items-center justify-between text-xs text-[#3d4353]">
                    <span className="inline-flex items-center gap-1">
                      <Clock size={12} />
                      {show.time}
                    </span>
                    <span className="rounded-full bg-[#faf9f9] px-2 py-0.5 text-[10px] font-semibold text-[#101522]">
                      {show.status}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </aside>
        </div>

        {/* Bottom 3-Column Broadcast Schedule Grid */}
        <section className="mt-10 border-t border-[#efb9bd] pt-4">
          <h2 className="font-serif text-2xl font-bold text-[#101522]">
            Broadcast Schedule
          </h2>
          <p className="mt-1 mb-5 text-sm text-[#3d4353]">
            Upcoming shows across business, technology, startups, policy, and
            founder conversations.
          </p>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {LIVE_PROGRAMMES.map((show) => (
              <div
                key={show.title}
                className="flex flex-col justify-between rounded-lg border border-[#e2dfe4] bg-white p-5 shadow-sm"
              >
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#B91C1C]">
                    {show.category}
                  </span>
                  <h3 className="mt-1.5 font-serif text-lg font-bold leading-snug text-[#101522]">
                    {show.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#3d4353]">{show.host}</p>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-[#e7e5ea] pt-3 text-xs text-[#3d4353]">
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <Clock size={13} />
                    {show.time}
                  </span>
                  <span className="font-semibold text-[#B91C1C]">
                    {show.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default LivePage;
