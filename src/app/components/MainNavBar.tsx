import { Link, useLocation } from "react-router";
import { Menu, Home, ChevronDown, ChevronRight } from "lucide-react";

const NAV_ITEMS = [
  { label: "Business", to: "/business-news" },
  { label: "Markets", to: "/markets" },
  { label: "Technology", to: "/innovation" },
  { label: "World", to: "/international-news" },
  { label: "Lifestyle", to: "/" },
  { label: "Science & Health", to: "/" },
  { label: "Opinion", to: "/" },
  { label: "Magazine", to: "/magazine" },
  { label: "More", to: "/" },
];

export function MainNavBar({ onMenuClick }: { onMenuClick?: () => void }) {
  const { pathname } = useLocation();

  return (
    <nav className="hidden border-y border-zinc-200 bg-white lg:block">
      <div className="pt-container flex items-center gap-6 py-3">
        {/* Red Menu button */}
        <button
          type="button"
          onClick={onMenuClick}
          className="flex shrink-0 items-center gap-2 rounded-md bg-[#CC0000] px-5 py-3 font-sans text-[15px] font-bold text-white hover:bg-[#b30000]"
        >
          <Menu size={18} />
          Menu
          <ChevronDown size={14} />
        </button>

        {/* Home icon */}
        <Link to="/" aria-label="Home" className="shrink-0 text-black">
          <Home size={22} fill="currentColor" />
        </Link>

        {/* Links, spread evenly across the row */}
        <div className="flex flex-1 items-center justify-between">
          {NAV_ITEMS.map((item) => {
            const active = item.to !== "/" && pathname === item.to;
            return (
              <Link
                key={item.label}
                to={item.to}
                className={`flex shrink-0 items-center gap-1 font-serif text-[16px] font-bold ${
                  active ? "text-[#CC0000]" : "text-zinc-900 hover:text-[#CC0000]"
                }`}
              >
                {item.label}
                <ChevronRight size={14} />
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}