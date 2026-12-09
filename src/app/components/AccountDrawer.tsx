import { useState } from "react";
import { Link } from "react-router";
import { Bell, Settings, X } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { PrideLogo } from "./PrideLogo";

interface AccountDrawerProps {
  open: boolean;
  onClose: () => void;
}

const SAMPLE_NOTIFICATIONS = [
  {
    kicker: "DAILY COVER STORY",
    title: "Tech's Trillion-Dollar Fortunes: The 2026 Top 20",
    time: "1h ago",
    isNew: true,
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=240&q=80",
    path: "/article/dec2026-tech-trillion-dollar-fortunes-top-20",
  },
  {
    kicker: "BREAKING",
    title: "Tesla Shareholders Meet on SpaceX as Nvidia Reinstates Huang",
    time: "2h ago",
    isNew: true,
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=240&q=80",
    path: "/article/dec2026-tesla-shareholders-nvidia-markets-dec1-7",
  },
  {
    kicker: "DEALS & LISTINGS",
    title: "SpaceX ($75B), Anthropic ($107B) & Jio Platforms ($3.2B) Redefine IPOs",
    time: "6h ago",
    isNew: false,
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=240&q=80",
    path: "/article/dec2026-deals-listings-spacex-anthropic-jio",
  },
];

export function AccountDrawer({ open, onClose }: AccountDrawerProps) {
  const { user } = useAuth();
  const [tab, setTab] = useState<"account" | "notifications" | "settings">("account");

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex justify-end bg-black/55 backdrop-blur-[1px]">
      <div className="relative flex h-full w-full max-w-[380px] flex-col bg-[#141414] text-white shadow-2xl">
        {/* Top bar */}
        <div className="flex items-center justify-between px-5 pt-4 pb-2">
          <PrideLogo className="h-7 w-7" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close account drawer"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-gray-200 hover:bg-white/20 hover:text-white"
          >
            <X size={16} />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-6 border-b border-white/15 px-5 text-[13px] font-medium">
          <button
            type="button"
            onClick={() => setTab("account")}
            className={`border-b-2 pb-2.5 transition-colors ${
              tab === "account"
                ? "border-white text-white"
                : "border-transparent text-gray-400 hover:text-white"
            }`}
          >
            My Account
          </button>
          <button
            type="button"
            onClick={() => setTab("notifications")}
            className={`border-b-2 pb-2.5 transition-colors ${
              tab === "notifications"
                ? "border-white text-white"
                : "border-transparent text-gray-400 hover:text-white"
            }`}
          >
            Notifications
          </button>
          <button
            type="button"
            onClick={() => setTab("settings")}
            aria-label="Notification Settings"
            className={`border-b-2 pb-2.5 transition-colors ${
              tab === "settings"
                ? "border-white text-white"
                : "border-transparent text-gray-400 hover:text-white"
            }`}
          >
            <Bell size={15} />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {tab === "account" && (
            <div>
              <div className="divide-y divide-white/10">
                <Link
                  to="/dashboard"
                  onClick={onClose}
                  className="block py-3.5 text-[14px] font-semibold text-white hover:text-gray-300"
                >
                  For You
                </Link>
                <Link
                  to="/dashboard/notifications"
                  onClick={onClose}
                  className="block py-3.5 text-[14px] font-semibold text-white hover:text-gray-300"
                >
                  Newsletters
                </Link>
                <Link
                  to="/dashboard"
                  onClick={onClose}
                  className="block py-3.5 text-[14px] font-semibold text-white hover:text-gray-300"
                >
                  Reading List
                </Link>
              </div>

              <div className="mt-5 border-t border-white/10 pt-4 text-[13px] text-gray-300">
                {user ? (
                  <div className="space-y-2">
                    <p className="text-xs text-gray-400">Signed in as</p>
                    <p className="font-semibold text-white">{user.email}</p>
                    <Link
                      to="/dashboard"
                      onClick={onClose}
                      className="mt-2 inline-block rounded bg-[#0066cc] px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
                    >
                      Open Dashboard
                    </Link>
                  </div>
                ) : (
                  <p>
                    Already have an account?{" "}
                    <Link
                      to="/login"
                      onClick={onClose}
                      className="font-semibold text-white underline hover:text-gray-200"
                    >
                      Sign In
                    </Link>
                  </p>
                )}
              </div>
            </div>
          )}

          {tab === "notifications" && (
            <div className="space-y-4">
              <p className="text-[12px] font-semibold text-gray-300">Today</p>
              <div className="divide-y divide-white/10">
                {SAMPLE_NOTIFICATIONS.map((item) => (
                  <Link
                    key={item.title}
                    to={item.path}
                    onClick={onClose}
                    className="group flex items-start gap-3 py-3 first:pt-0"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-14 w-14 shrink-0 rounded-sm object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <span className="block text-[9px] font-bold uppercase tracking-wider text-gray-400">
                        {item.kicker}
                      </span>
                      <p className="mt-0.5 line-clamp-2 text-[13px] font-semibold leading-snug text-white group-hover:underline">
                        {item.title}
                      </p>
                      <div className="mt-1 flex items-center gap-2 text-[11px] text-gray-400">
                        <span>{item.time}</span>
                        {item.isNew && (
                          <span className="rounded bg-[#1d4ed8] px-1.5 py-0.5 text-[9px] font-bold text-white">
                            NEW
                          </span>
                        )}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {tab === "settings" && (
            <div className="py-6">
              <h3 className="font-serif text-[22px] font-bold leading-snug text-white">
                Customize Your Notifications
              </h3>
              <p className="mt-2 text-[13px] leading-relaxed text-gray-300">
                Access more premium news alerts and other member perks.
              </p>
              <Link
                to={user ? "/dashboard/notifications" : "/login"}
                onClick={onClose}
                className="mt-5 block w-full rounded bg-[#0073e6] py-2.5 text-center text-[13px] font-semibold text-white hover:bg-blue-600"
              >
                {user ? "Manage Notification Preferences" : "Sign In or Create a Free Account"}
              </Link>
            </div>
          )}
        </div>

        {/* Sticky bottom CTA for guests on Notifications tab */}
        {!user && tab === "notifications" && (
          <div className="border-t border-white/10 bg-[#1a1a1a] p-4">
            <p className="mb-2.5 text-center text-[13px] font-semibold text-white">
              Get Custom Alerts With Member Perks
            </p>
            <Link
              to="/login"
              onClick={onClose}
              className="block w-full rounded bg-[#0073e6] py-2.5 text-center text-[13px] font-semibold text-white hover:bg-blue-600"
            >
              Sign In or Create a Free Account
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
