import { useState, type FormEvent } from "react";
import {
  Layout,
  Newspaper,
  Mail,
  Video,
  Smartphone,
  CalendarDays,
  Layers,
} from "lucide-react";

/* ─────────────────────────────────────────────────────────
   ADVERTISE — The Pride Times Advertising & Partnerships
   Professional editorial display, sponsored content, and
   corporate sponsorship packages.
───────────────────────────────────────────────────────── */

const ADVERTISING_EMAIL = "advertising@thepridetime.com";

const products = [
  {
    icon: Layout,
    title: "Digital Display",
    text: "Banner and native ads across all Pride Times digital properties. Leaderboard, rectangle, and inline formats.",
  },
  {
    icon: Newspaper,
    title: "Sponsored Content",
    text: "Thought leadership articles published under your brand alongside our editorial content.",
  },
  {
    icon: Layers,
    title: "Section Sponsorship",
    text: "Own a whole section, such as Technology, Energy or Markets, with your brand on the section page and its articles.",
  },
  {
    icon: Mail,
    title: "Newsletter Sponsorship",
    text: "Exclusive placement in our daily business briefing sent to 800K+ subscribers.",
  },
  {
    icon: Video,
    title: "Video Sponsorship",
    text: "Pre-roll and mid-roll integration with our market analysis and CEO interview video series.",
  },
  {
    icon: Smartphone,
    title: "Mobile & App",
    text: "Reach readers through our iOS and Android apps with contextual ad formats.",
  },
  {
    icon: CalendarDays,
    title: "Events & Conferences",
    text: "Sponsor the Pride Times CEO Summit, Innovation Forum, and Global Finance Conference.",
  },
];

const placements = [
  { slot: "Home page banner", where: "Home page, above the footer", size: "728×90 (468×60 on small screens)", type: "Sponsor or network" },
  { slot: "Article inline", where: "Inside the article, after the first section", size: "728×90 (scales to fit)", type: "Sponsor or network" },
  { slot: "Article sidebar", where: "Beside the article on desktop", size: "Scales to the column", type: "Sponsor or network" },
  { slot: "Above footer", where: "Every page, above the footer", size: "728×90 (scales to fit)", type: "Sponsor or network" },
  { slot: "Section sponsor", where: "Section page header and its articles", size: "Logo and one line of text", type: "Exclusive sponsor" },
];

export function AdvertisePage() {
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    interest: "Digital Display",
    message: "",
  });

  function update(key: string, value: string) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  /* Opens the visitor's email app with the details filled in. */
  function submit(event: FormEvent) {
    event.preventDefault();
    const subject = "Advertising enquiry: " + form.interest + " (" + form.company + ")";
    const body =
      "Name: " + form.name + "\n" +
      "Company: " + form.company + "\n" +
      "Email: " + form.email + "\n" +
      "Interested in: " + form.interest + "\n\n" +
      form.message;
    window.location.href =
      "mailto:" + ADVERTISING_EMAIL +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(body);
  }

  const inputClass =
    "w-full border border-[#d1d5db] rounded-md px-3 py-2 text-[14px] text-[#111111] bg-white focus:outline-none focus:border-[#071a2d]";

  return (
    <main className="bg-white text-[#111111]">
      <div className="pt-container py-10">

        {/* ── Top red editorial line ─────────────────────── */}
        <div className="border-t-[3px] border-[#e31b23] mb-6" />

        {/* ── Page heading ────────────────────────────────── */}
        <h1 className="font-serif text-[26px] sm:text-[30px] font-bold text-[#111111] mb-2">
          Advertise with The Pride Times
        </h1>

        <p className="text-[14px] sm:text-[15px] text-[#666666] mb-8">
          Reach 2M+ business decision-makers, executives, and investors worldwide.
        </p>

        {/* ── Product grid ────────────────────────────────── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
          {products.map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.title}
                className="border border-[#e2e2e2] rounded-md p-6 bg-white hover:border-[#071a2d] transition-colors"
              >
                <div className="w-10 h-10 rounded-md bg-[#071a2d]/5 text-[#071a2d] flex items-center justify-center mb-4">
                  <Icon size={20} strokeWidth={2} />
                </div>

                <h3 className="text-[16px] font-bold text-[#111111] mb-2 font-serif">
                  {p.title}
                </h3>

                <p className="text-[13px] sm:text-[14px] text-[#555555] leading-[1.65]">
                  {p.text}
                </p>
              </div>
            );
          })}
        </div>

        {/* ── Ad placements ────────────────────────────────── */}
        <section id="placements" className="mb-10">
          <div className="border-t-[3px] border-[#111111] pt-3 mb-4">
            <h2 className="font-serif text-[22px] font-bold">Ad placements</h2>
            <p className="text-[13px] text-[#666666] mt-1">
              Every sponsor placement carries a clear Sponsored label. Pricing is shared in the media kit.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[13px] sm:text-[14px] border-collapse">
              <thead>
                <tr className="border-b border-[#d1d5db] text-[11px] uppercase tracking-[0.08em] text-[#666666]">
                  <th className="py-2 pr-4">Placement</th>
                  <th className="py-2 pr-4">Where it appears</th>
                  <th className="py-2 pr-4">Size</th>
                  <th className="py-2 pr-4">Type</th>
                  <th className="py-2">Price</th>
                </tr>
              </thead>
              <tbody>
                {placements.map((row) => (
                  <tr key={row.slot} className="border-b border-[#e5e7eb] align-top">
                    <td className="py-3 pr-4 font-bold">{row.slot}</td>
                    <td className="py-3 pr-4 text-[#444444]">{row.where}</td>
                    <td className="py-3 pr-4 text-[#444444]">{row.size}</td>
                    <td className="py-3 pr-4 text-[#444444]">{row.type}</td>
                    <td className="py-3 text-[#444444]">On request</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* ── Media kit CTA + enquiry form ─────────────────── */}
        <section
          id="media-kit"
          className="bg-[#071a2d] rounded-md py-12 px-6 flex flex-col items-center text-center"
        >
          <h2 className="font-serif text-[26px] sm:text-[30px] font-bold text-white mb-3">
            Get a Media Kit
          </h2>

          <p className="text-[14px] sm:text-[15px] text-gray-300 mb-6 max-w-xl">
            Our advertising team will build a custom proposal for your brand goals.
          </p>

          <a
            href={"mailto:" + ADVERTISING_EMAIL}
            className="pt-subscribe-btn inline-flex items-center justify-center px-6 py-3 mb-8"
          >
            Contact Advertising Team
          </a>

          <form onSubmit={submit} className="w-full max-w-xl grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
            <input className={inputClass} required placeholder="Your name" value={form.name} onChange={(e) => update("name", e.target.value)} />
            <input className={inputClass} required placeholder="Company" value={form.company} onChange={(e) => update("company", e.target.value)} />
            <input className={inputClass + " sm:col-span-2"} required type="email" placeholder="Work email" value={form.email} onChange={(e) => update("email", e.target.value)} />
            <select className={inputClass + " sm:col-span-2"} value={form.interest} onChange={(e) => update("interest", e.target.value)}>
              {products.map((p) => (
                <option key={p.title}>{p.title}</option>
              ))}
            </select>
            <textarea className={inputClass + " sm:col-span-2"} rows={4} placeholder="What would you like to achieve?" value={form.message} onChange={(e) => update("message", e.target.value)} />
            <button type="submit" className="pt-subscribe-btn sm:col-span-2 inline-flex items-center justify-center px-6 py-3">
              Send enquiry
            </button>
          </form>
        </section>

      </div>
    </main>
  );
}