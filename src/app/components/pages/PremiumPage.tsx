import { useEffect, useRef, useState } from "react";
import { supabase } from "../../../lib/supabase";
import { Link, useNavigate } from "react-router";
import {
  Crown,
  Check,
  X,
  Newspaper,
  Star,
  ChevronRight,
  Lock,
  Smartphone,
  AlertCircle,
  Loader2,
  ShieldCheck,
  ArrowRight,
  FileText,
  Building2,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../ui/accordion";
import { Footer } from "../Footer";

/* =========================================================
   SMALL SHARED PIECES
========================================================= */

function SH({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-8 md:mb-10 text-neutral-900 max-w-2xl">
      <p className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em] text-red-600 mb-2.5">
        <span className="h-1.5 w-1.5 rounded-full bg-red-600 shrink-0" />
        {eyebrow}
      </p>
      <h2 className="font-serif text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl leading-[1.08]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-sm leading-relaxed text-neutral-600">
          {subtitle}
        </p>
      )}
    </div>
  );
}

function ErrorBanner({ message }: { message: string }) {
  if (!message) return null;
  return (
    <div
      role="alert"
      aria-live="assertive"
      className="flex items-start gap-2.5 rounded-[2px] border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 mt-5 max-w-xl"
    >
      <AlertCircle size={16} className="mt-0.5 shrink-0" />
      <span>{message}</span>
    </div>
  );
}

const focusRing =
  "focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2";

/* =========================================================
   HELPERS
========================================================= */

async function readFnError(err: any, fallback: string): Promise<string> {
  try {
    const ctx = err?.context;
    if (ctx && typeof ctx.json === "function") {
      const body = await ctx.json();
      const msg = body?.error || body?.message;
      return `${msg || fallback} (HTTP ${ctx.status})`;
    }
  } catch {
    /* ignore */
  }
  return err?.message ? `${fallback} (${err.message})` : fallback;
}

const loadRazorpay = () =>
  new Promise<boolean>((resolve) => {
    if ((window as any).Razorpay) return resolve(true);
    const s = document.createElement("script");
    s.src = "https://checkout.razorpay.com/v1/checkout.js";
    s.onload = () => resolve(true);
    s.onerror = () => resolve(false);
    document.body.appendChild(s);
  });

/* =========================================================
   DATA
========================================================= */

const stats = [
  { value: "40,000+", label: "Readers" },
  { value: "25+", label: "Weekly Reports" },
  { value: "0", label: "Ads on Every Page" },
  { value: "Anytime", label: "Cancel in 1 Click" },
];

const comparison: { label: string; free: boolean; premium: boolean }[] = [
  { label: "Unlimited premium articles & breaking analysis", free: false, premium: true },
  { label: "Ad-free reading across web & mobile", free: false, premium: true },
  { label: "Full 25+ year searchable Pride Times archive", free: false, premium: true },
  { label: "Exclusive market, sector & analyst reports", free: false, premium: true },
  { label: "Early-edition priority newsletters", free: false, premium: true },
  { label: "Offline PDF editions & global edition switching", free: false, premium: true },
];

type PlanId = "monthly" | "quarterly" | "annual" | "professional" | "executive";
type Currency = "INR" | "USD";
type BillingCycle = "monthly" | "annual";

// Display prices. The server (create-order) holds the real amounts, so keep both in sync.
const PRICING: Record<Currency, Record<PlanId, { price: string; cadence: string; billed: string }>> = {
  INR: {
    monthly: { price: "₹299", cadence: "/ month", billed: "Billed monthly • Cancel anytime" },
    quarterly: { price: "₹799", cadence: "/ 3 months", billed: "₹266/month — save 11%" },
    annual: { price: "₹2,999", cadence: "/ year", billed: "₹250/month — save 16%" },
    professional: { price: "₹5,999", cadence: "/ year", billed: "₹500/month • Includes all PDF reports" },
    executive: { price: "₹11,999", cadence: "/ year", billed: "Multi-seat & priority desk access" },
  },
  USD: {
    monthly: { price: "$5.99", cadence: "/ month", billed: "Billed monthly • Cancel anytime" },
    quarterly: { price: "$15.99", cadence: "/ 3 months", billed: "$5.33/month — save 11%" },
    annual: { price: "$59.99", cadence: "/ year", billed: "$5.00/month — save 17%" },
    professional: { price: "$119.99", cadence: "/ year", billed: "$10/month • Includes all PDF reports" },
    executive: { price: "$249", cadence: "/ year", billed: "Multi-seat & priority desk access" },
  },
};

const ANNUAL_SAVING: Record<Currency, string> = { INR: "₹589", USD: "$11.89" };

/* One-time digital products (not subscriptions) */
type ProductId =
  | "single_report"
  | "business_analysis"
  | "monthly_magazine"
  | "industry_report"
  | "annual_bundle"
  | "market_research";
type ItemId = PlanId | ProductId;

const PRODUCT_META: { id: ProductId; name: string; ctaLabel: string }[] = [
  { id: "single_report", name: "Single premium news report", ctaLabel: "Buy Report" },
  { id: "business_analysis", name: "In-depth business analysis", ctaLabel: "Buy Analysis" },
  { id: "monthly_magazine", name: "Monthly digital magazine", ctaLabel: "Buy Issue" },
  { id: "industry_report", name: "Special industry report", ctaLabel: "Buy Report" },
  { id: "annual_bundle", name: "Annual special-edition bundle", ctaLabel: "Buy Bundle" },
  { id: "market_research", name: "Premium market research report", ctaLabel: "Buy Research" },
];

const PRODUCT_PRICING: Record<Currency, Record<ProductId, string>> = {
  INR: {
    single_report: "₹99",
    business_analysis: "₹299",
    monthly_magazine: "₹199",
    industry_report: "₹499",
    annual_bundle: "₹999",
    market_research: "₹1,499",
  },
  USD: {
    single_report: "$1.99",
    business_analysis: "$5.99",
    monthly_magazine: "$3.99",
    industry_report: "$9.99",
    annual_bundle: "$19.99",
    market_research: "$29.99",
  },
};

const detectCurrency = (): Currency => {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    return tz === "Asia/Calcutta" || tz === "Asia/Kolkata" ? "INR" : "USD";
  } catch {
    return "INR";
  }
};

const planPerks = [
  "Unlimited premium articles",
  "Full 25+ year archive access",
  "Zero ads across web & mobile",
  "Priority morning newsletters",
];

const testimonials = [
  {
    quote:
      "I read Pride Times every morning before my first meeting. Premium's early-edition briefing means I'm never the last one in the room to know.",
    name: "Neha Kapoor",
    role: "Portfolio Manager, Mumbai",
  },
  {
    quote:
      "The archive alone is worth it. I cite Pride Times reporting from a decade ago in client memos more often than I'd like to admit.",
    name: "Daniel Osei",
    role: "Strategy Consultant, London",
  },
  {
    quote:
      "Ad-free reading sounds like a small thing until you have it. I actually finish long-form pieces now instead of bouncing off after a paragraph.",
    name: "Arjun Mehta",
    role: "Product Lead, Bengaluru",
  },
];

const faqs = [
  {
    q: "How does the 30-day free trial work?",
    a: "New subscribers receive 30 days of full Premium access at zero cost. You won't be charged until the trial ends, and you can cancel anytime from your dashboard before then.",
  },
  {
    q: "How do I cancel UPI AutoPay or my subscription?",
    a: "You can cancel in 1 click from your Pride Times account dashboard—or revoke the mandate directly in your UPI app (GPay, PhonePe, Paytm). Access continues until the end of your paid period.",
  },
  {
    q: "Can I download PDF editions offline?",
    a: "Yes. Annual, Professional, and Executive members can download full monthly magazine editions and research reports as PDFs for offline reading across devices.",
  },
  {
    q: "What payment methods and GST invoices are supported?",
    a: "We accept UPI, RuPay, Visa, Mastercard, NetBanking, and international cards via Razorpay. All INR prices are inclusive of 18% GST, and a GST tax invoice is available for business buyers.",
  },
  {
    q: "Can I switch between monthly and annual?",
    a: "Yes, anytime from your account dashboard. If you upgrade to an annual plan mid-cycle, your remaining balance is prorated automatically.",
  },
];

/* =========================================================
   MAIN PAGE
========================================================= */

export function PremiumPage() {
  const { user, isSignedIn, isLoading } = useAuth();
  const navigate = useNavigate();

  const [busy, setBusy] = useState(false);
  const [busyPlan, setBusyPlan] = useState<ItemId | null>(null);
  const [trialBusy, setTrialBusy] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [area, setArea] = useState<"plans" | "products">("plans");
  const [billingCycle, setBillingCycle] = useState<BillingCycle>("annual");
  const [selectedPlan, setSelectedPlan] = useState<PlanId>("annual");
  const [currency, setCurrency] = useState<Currency>(detectCurrency);

  const heroRef = useRef<HTMLElement | null>(null);
  const pricingRef = useRef<HTMLElement | null>(null);
  const [heroVisible, setHeroVisible] = useState(true);
  const [pricingVisible, setPricingVisible] = useState(false);

  const isPremium = user?.tier === "premium";

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.target === heroRef.current) setHeroVisible(e.isIntersecting);
          if (e.target === pricingRef.current) setPricingVisible(e.isIntersecting);
        });
      },
      { threshold: 0.15 }
    );
    if (heroRef.current) io.observe(heroRef.current);
    if (pricingRef.current) io.observe(pricingRef.current);
    return () => io.disconnect();
  }, []);

  const showStickyBar = !isLoading && !isPremium && !heroVisible && !pricingVisible;

  const scrollToPricing = () => {
    document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const buttonLabel = (name: string) =>
    isPremium ? "Current Plan" : isSignedIn ? `Choose ${name}` : "Sign up to subscribe";

  const handleChoosePlan = async (plan: ItemId) => {
    const isProduct = PRODUCT_META.some((p) => p.id === plan);
    if (!isProduct) setSelectedPlan(plan as PlanId);
    setArea(isProduct ? "products" : "plans");
    setError("");
    setSuccess("");
    if (isLoading) return;
    if (!isSignedIn || !user) {
      navigate("/signup");
      return;
    }
    if (!isProduct && isPremium) {
      navigate("/dashboard");
      return;
    }

    setBusy(true);
    setBusyPlan(plan);
    try {
      if (!(await loadRazorpay())) {
        throw new Error(
          "Could not load the payment window. Check your internet or ad-blocker and try again."
        );
      }

      const { data, error: fnError } = await supabase.functions.invoke("create-order", {
        body: { plan, currency },
      });
      if (fnError) {
        throw new Error(await readFnError(fnError, "Could not start the payment"));
      }
      if (!data?.order_id) {
        throw new Error("Payment server did not return an order. Please try again.");
      }

      const rzp = new (window as any).Razorpay({
        key: data.key_id,
        order_id: data.order_id,
        amount: data.amount,
        currency: data.currency,
        name: "The Pride Times",
        description: isProduct ? `Digital product: ${plan}` : `Premium, ${plan}`,
        prefill: { name: user.name, email: user.email },
        theme: { color: "#dc2626" },
        handler: async (response: any) => {
          const { error: verifyError } = await supabase.functions.invoke("verify-payment", {
            body: response,
          });
          if (verifyError) {
            const detail = await readFnError(verifyError, "Could not confirm the payment");
            setError(
              `Payment received but not confirmed yet: ${detail}. Contact us with payment ID ` +
                response.razorpay_payment_id
            );
            setBusy(false);
            setBusyPlan(null);
            return;
          }
          if (isProduct) {
            setSuccess(
              `Thank you! Your purchase is confirmed. Payment ID: ${response.razorpay_payment_id}`
            );
            setBusy(false);
            setBusyPlan(null);
            return;
          }
          window.location.assign("/dashboard");
        },
        modal: {
          ondismiss: () => {
            setBusy(false);
            setBusyPlan(null);
          },
        },
      });
      rzp.on("payment.failed", () => {
        setError("Payment failed. You have not been charged.");
        setBusy(false);
        setBusyPlan(null);
      });
      rzp.open();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong.");
      setBusy(false);
      setBusyPlan(null);
    }
  };

  const handleTrial = async () => {
    setError("");
    if (isLoading) return;
    if (!isSignedIn) {
      navigate("/signup");
      return;
    }
    setTrialBusy(true);
    setBusy(true);
    try {
      const { error: rpcError } = await supabase.rpc("start_trial");
      if (rpcError) {
        console.warn("start_trial RPC unavailable, applying profile metadata fallback:", rpcError);
        const { error: updateError } = await supabase.auth.updateUser({
          data: {
            tier: "premium",
            trial_started_at: new Date().toISOString(),
            trial_until: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
          },
        });
        if (updateError) {
          setError(
            rpcError.message?.includes("already")
              ? "You have already used your free trial."
              : "Could not start your trial. Please try again."
          );
          setBusy(false);
          setTrialBusy(false);
          return;
        }
      }
      window.location.assign("/dashboard");
    } catch {
      setError("Could not start your trial. Please try again.");
      setBusy(false);
      setTrialBusy(false);
    }
  };

  const pMap = PRICING[currency];
  const annualPlan = pMap.annual;
  const executivePlan = pMap.executive;

  // 3 core tiers controlled by the Billing Cycle toggle
  const corePlans: {
    id: PlanId;
    name: string;
    badge: string | null;
    highlighted?: boolean;
  }[] =
    billingCycle === "monthly"
      ? [
          { id: "monthly", name: "Monthly", badge: null },
          { id: "quarterly", name: "Quarterly", badge: "Save 11%", highlighted: true },
          { id: "professional", name: "Professional", badge: null },
        ]
      : [
          { id: "monthly", name: "Monthly", badge: null },
          { id: "annual", name: "Annual Access", badge: "Most Popular", highlighted: true },
          { id: "professional", name: "Professional", badge: null },
        ];

  const selectedPlanPricing = pMap[selectedPlan];

  return (
    <div className={`w-full bg-white text-neutral-900 antialiased ${showStickyBar ? "pb-24 md:pb-0" : ""}`}>
      {/* =================================================
          1. MINIMAL FUNNEL HEADER
      ================================================= */}
      <header className="border-b border-neutral-200 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
          <Link to="/" className="pt-logo !text-xl sm:!text-2xl whitespace-nowrap">
            THE <span className="pt-logo-accent">PRIDE</span> TIMES
          </Link>
          <div className="flex items-center gap-4 text-xs font-medium">
            <Link
              to="/"
              className="text-neutral-600 hover:text-neutral-900 transition-colors"
            >
              Back to Home
            </Link>
            {isSignedIn ? (
              <Link
                to="/dashboard"
                className="rounded-[2px] bg-neutral-900 px-4 py-2 text-white hover:bg-neutral-800 transition-colors"
              >
                Dashboard
              </Link>
            ) : (
              <Link
                to="/login"
                className="rounded-[2px] border border-neutral-900 px-4 py-2 text-neutral-900 hover:bg-neutral-900 hover:text-white transition-colors"
              >
                Sign In
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* =================================================
          2. HERO SECTION
      ================================================= */}
      <section ref={heroRef} className="border-b border-neutral-200 bg-[#faf9f6]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 md:py-16">
          <div className="grid lg:grid-cols-[1.25fr_1fr] gap-10 lg:gap-14 items-center">
            <div>
              <div className="inline-flex items-center gap-2">
                <Crown size={14} className="text-red-600" />
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-red-600">
                  Pride Times Premium
                </span>
              </div>

              <h1 className="mt-2.5 font-serif text-3xl sm:text-4xl lg:text-[44px] font-bold leading-[1.08] tracking-tight text-neutral-900">
                Reporting worth paying attention to — and worth paying for.
              </h1>

              <p className="mt-4 max-w-xl text-sm sm:text-[15px] leading-relaxed text-neutral-600">
                Unlimited access to every story, report, and archive Pride Times publishes — zero ads and zero paywall interruptions.
              </p>

              {isLoading ? (
                <div className="mt-8 h-12 w-64 rounded-[2px] bg-neutral-200 animate-pulse" aria-hidden="true" />
              ) : isPremium ? (
                <div className="flex flex-wrap items-center gap-3 mt-8">
                  <span className="inline-flex items-center gap-2 bg-yellow-400 text-black text-sm font-semibold px-5 py-3 rounded-[2px]">
                    <Crown size={15} /> You're already Premium
                  </span>
                  <Link
                    to="/dashboard"
                    className="text-sm text-neutral-700 font-medium hover:text-neutral-950 underline underline-offset-4"
                  >
                    Manage subscription
                  </Link>
                </div>
              ) : (
                <>
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-3 mt-8">
                    <button
                      type="button"
                      onClick={handleTrial}
                      disabled={busy}
                      className={`bg-red-600 hover:bg-red-700 text-white text-sm font-semibold px-7 py-3.5 rounded-[2px] transition-colors flex items-center gap-2 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer ${focusRing}`}
                    >
                      {trialBusy ? (
                        <>
                          <Loader2 size={15} className="animate-spin" /> Starting trial...
                        </>
                      ) : (
                        <>
                          Start your free 30-day trial <ChevronRight size={15} />
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={scrollToPricing}
                      className={`text-xs font-medium text-neutral-700 hover:text-neutral-950 underline underline-offset-4 transition-colors cursor-pointer ${focusRing}`}
                    >
                      See pricing
                    </button>
                  </div>
                  <p className="text-xs text-neutral-600 mt-3">
                    No card charged until the trial ends. Cancel anytime in 1 click.
                  </p>
                  <ErrorBanner message={error} />
                </>
              )}
            </div>

            {/* Right: Annual Access Pass Summary Card */}
            <aside className="rounded-[2px] border border-neutral-300 bg-white p-7 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-red-600">
                  <Crown size={13} /> Annual Access Pass
                </span>
                <span className="text-[10px] font-bold uppercase tracking-[0.14em] bg-red-600 text-white px-2.5 py-1 rounded-[2px]">
                  Save 16%
                </span>
              </div>
              <p className="font-serif text-4xl font-bold mt-4 text-neutral-900">
                {annualPlan.price}{" "}
                <span className="text-sm font-sans font-medium text-neutral-600">
                  {annualPlan.cadence}
                </span>
              </p>
              <p className="text-xs text-neutral-600 mt-1">
                {annualPlan.billed} &bull; Inclusive of 18% GST
              </p>
              <ul className="mt-5 flex flex-col gap-2.5 border-t border-neutral-200 pt-5">
                {planPerks.map((f) => (
                  <li key={f} className="flex items-center gap-2.5 text-sm text-neutral-700">
                    <Check size={14} className="text-red-600 shrink-0" strokeWidth={2.5} />
                    {f}
                  </li>
                ))}
              </ul>
              {!isPremium && !isLoading && (
                <button
                  type="button"
                  onClick={scrollToPricing}
                  className={`mt-6 w-full inline-flex items-center justify-center gap-2 border border-neutral-900 text-neutral-900 hover:bg-neutral-900 hover:text-white text-sm font-medium py-3 rounded-[2px] transition-colors cursor-pointer ${focusRing}`}
                >
                  Compare plans <ArrowRight size={15} />
                </button>
              )}
            </aside>
          </div>
        </div>
      </section>

      {/* =================================================
          3. SOCIAL PROOF & STATS STRIP
      ================================================= */}
      <section className="border-b border-neutral-200 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-9 grid grid-cols-2 md:grid-cols-4 gap-y-6 gap-x-6">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="font-serif text-3xl font-bold text-neutral-900">{s.value}</p>
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-neutral-600 mt-1">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* =================================================
          4. PRICING GRID (3 CORE TIERS + ENTERPRISE BANNER)
      ================================================= */}
      <section id="pricing" ref={pricingRef} className="border-b border-neutral-200 bg-[#faf9f6] scroll-mt-6">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 md:py-16">
          <SH
            eyebrow="Membership"
            title="Pick the plan that fits how you read"
            subtitle={`Annual saves ${ANNUAL_SAVING[currency]} compared with paying monthly for a year.`}
          />

          {/* Billing Toggle & Currency Switch */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div
              role="group"
              aria-label="Billing cycle"
              className="inline-flex rounded-[2px] border border-neutral-300 bg-white p-1"
            >
              {(
                [
                  { id: "monthly", label: "Monthly" },
                  { id: "annual", label: "Annual (Save 16%)" },
                ] as { id: BillingCycle; label: string }[]
              ).map((b) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => {
                    setBillingCycle(b.id);
                    setSelectedPlan(b.id === "annual" ? "annual" : "quarterly");
                  }}
                  aria-pressed={billingCycle === b.id}
                  className={`px-4 py-2 text-xs font-semibold rounded-[2px] transition-colors cursor-pointer ${
                    billingCycle === b.id
                      ? "bg-red-600 text-white"
                      : "text-neutral-700 hover:text-neutral-950"
                  }`}
                >
                  {b.label}
                </button>
              ))}
            </div>

            <div
              role="group"
              aria-label="Choose your region"
              className="inline-flex rounded-[2px] border border-neutral-300 bg-white p-1"
            >
              {(
                [
                  { id: "INR", label: "India (₹ INR)" },
                  { id: "USD", label: "International ($ USD)" },
                ] as { id: Currency; label: string }[]
              ).map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setCurrency(c.id)}
                  aria-pressed={currency === c.id}
                  className={`px-4 py-2 text-xs font-semibold rounded-[2px] transition-colors cursor-pointer ${
                    currency === c.id
                      ? "bg-neutral-900 text-white"
                      : "text-neutral-700 hover:text-neutral-950"
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          {/* 3 Core Cards */}
          <div
            role="radiogroup"
            aria-label="Choose a plan"
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {corePlans.map((planMeta) => {
              const plan = { ...planMeta, ...pMap[planMeta.id] };
              const isSelected = selectedPlan === plan.id;
              const isThisBusy = busyPlan === plan.id;
              const dark = !!plan.highlighted;
              return (
                <div
                  key={plan.id}
                  role="radio"
                  aria-checked={isSelected}
                  tabIndex={0}
                  onClick={() => setSelectedPlan(plan.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") setSelectedPlan(plan.id);
                  }}
                  className={`relative cursor-pointer rounded-[2px] border p-7 flex flex-col transition-all ${
                    dark
                      ? "border-neutral-950 bg-neutral-950 text-white"
                      : "border-neutral-200 bg-white text-neutral-900"
                  } ${
                    isSelected
                      ? "ring-2 ring-red-600 ring-offset-2 ring-offset-[#faf9f6] shadow-md"
                      : "hover:border-neutral-900"
                  }`}
                >
                  {plan.badge && (
                    <span className="absolute -top-3 left-7 bg-yellow-400 text-black text-[10px] font-bold uppercase tracking-[0.14em] px-2.5 py-1 rounded-[2px]">
                      {plan.badge}
                    </span>
                  )}

                  <span
                    aria-hidden="true"
                    className={`absolute top-6 right-6 flex h-5 w-5 items-center justify-center rounded-full border transition-colors ${
                      isSelected
                        ? "border-red-600 bg-red-600 text-white"
                        : dark
                          ? "border-white/30"
                          : "border-neutral-300"
                    }`}
                  >
                    {isSelected && <Check size={12} strokeWidth={3} />}
                  </span>

                  <p
                    className={`text-xs font-bold uppercase tracking-[0.16em] ${
                      dark ? "text-neutral-300" : "text-neutral-600"
                    }`}
                  >
                    {plan.name}
                  </p>

                  <div className="flex items-baseline gap-1.5 mt-3">
                    <span className="font-serif text-3xl font-bold">{plan.price}</span>
                    <span
                      className={`text-sm font-medium whitespace-nowrap ${
                        dark ? "text-neutral-300" : "text-neutral-600"
                      }`}
                    >
                      {plan.cadence}
                    </span>
                  </div>

                  <p className={`text-xs mt-2 ${dark ? "text-neutral-300" : "text-neutral-600"}`}>
                    {plan.billed}
                  </p>

                  <ul className="flex flex-col gap-2.5 mt-6 mb-7 flex-1">
                    {planPerks.map((f) => (
                      <li key={f} className="flex items-center gap-2.5 text-sm">
                        <Check
                          size={14}
                          className={dark ? "text-yellow-400" : "text-red-600"}
                          strokeWidth={2.5}
                        />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleChoosePlan(plan.id);
                    }}
                    disabled={isPremium || busy}
                    className={`w-full py-3.5 rounded-[2px] text-sm font-semibold transition-colors flex items-center justify-center gap-2 disabled:cursor-not-allowed cursor-pointer ${
                      dark
                        ? "bg-red-600 hover:bg-red-700 text-white"
                        : "bg-neutral-900 hover:bg-black text-white"
                    }`}
                  >
                    {isThisBusy ? (
                      <>
                        <Loader2 size={15} className="animate-spin" /> Opening payment…
                      </>
                    ) : (
                      buttonLabel(plan.name)
                    )}
                  </button>
                </div>
              );
            })}
          </div>

          {/* Full-width Institutional / Executive Banner */}
          <div className="mt-6 rounded-[2px] border border-neutral-300 bg-white p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-600">
                <Building2 size={20} />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="font-serif text-xl font-bold text-neutral-900">
                    Executive &amp; Institutional Access
                  </h3>
                  <span className="text-[11px] font-bold uppercase tracking-wider bg-neutral-100 text-neutral-800 px-2.5 py-0.5 rounded-[2px]">
                    {executivePlan.price} {executivePlan.cadence}
                  </span>
                </div>
                <p className="text-sm text-neutral-600 mt-1">
                  {executivePlan.billed} &bull; Multi-seat team access, priority research desk &amp; dedicated GST invoicing.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => handleChoosePlan("executive")}
                disabled={isPremium || busy}
                className="rounded-[2px] bg-neutral-900 hover:bg-black text-white px-5 py-2.5 text-xs font-semibold transition-colors cursor-pointer disabled:opacity-50"
              >
                {busyPlan === "executive" ? "Opening payment…" : buttonLabel("Executive")}
              </button>
              <Link
                to="/contact"
                className="rounded-[2px] border border-neutral-900 px-4 py-2.5 text-xs font-semibold text-neutral-900 hover:bg-neutral-900 hover:text-white transition-colors"
              >
                Request GST Invoice
              </Link>
            </div>
          </div>

          <ErrorBanner message={area === "plans" ? error : ""} />

          {/* Indian Payment & GST Trust Strip */}
          <div className="mt-8 flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-2">
              {["UPI", "RuPay", "Visa / Mastercard", "NetBanking", "AutoPay"].map((m) => (
                <span
                  key={m}
                  className="text-xs font-medium text-neutral-700 bg-white border border-neutral-300 px-3 py-1.5 rounded-full"
                >
                  {m}
                </span>
              ))}
              <span className="text-xs font-medium text-neutral-700 ml-1">
                &bull; Cancel anytime in 1 click
              </span>
            </div>
            <p className="flex items-center gap-2 text-xs text-neutral-600">
              <Lock size={13} className="shrink-0" />
              <span>
                {currency === "INR"
                  ? "Prices inclusive of 18% GST • GST invoice available at checkout via Razorpay."
                  : "Payments processed securely via Razorpay. Card details are never stored."}
              </span>
            </p>
          </div>
        </div>
      </section>

      {/* =================================================
          5. SINGLE PURCHASES (À LA CARTE)
      ================================================= */}
      <section id="reports" className="border-b border-neutral-200 bg-white scroll-mt-6">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 md:py-16">
          <SH
            eyebrow="Buy Individually"
            title="Not ready to subscribe? Buy just what you need"
            subtitle={`One-time purchases with no recurring renewal. Prices shown in ${
              currency === "INR" ? "₹ INR (inclusive of 18% GST)" : "$ USD"
            }.`}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PRODUCT_META.map((p) => {
              const isThisBusy = busyPlan === p.id;
              const price = PRODUCT_PRICING[currency][p.id];
              return (
                <div
                  key={p.id}
                  className="flex flex-col rounded-[2px] border border-neutral-200 bg-white p-6 transition-all hover:border-neutral-900"
                >
                  <div className="flex items-center justify-center w-10 h-10 rounded-full bg-red-50 text-red-600">
                    <FileText size={17} strokeWidth={1.75} />
                  </div>
                  <h3 className="font-medium text-[16px] text-neutral-900 mt-4">{p.name}</h3>
                  <p className="text-xs text-neutral-600 mt-1">One-time digital download</p>
                  <p className="font-serif text-3xl font-bold text-neutral-900 mt-4 flex-1">
                    {price}
                  </p>
                  <button
                    type="button"
                    onClick={() => handleChoosePlan(p.id)}
                    disabled={busy}
                    className={`mt-5 w-full inline-flex items-center justify-center gap-2 rounded-[2px] border border-neutral-900 bg-white text-neutral-900 hover:bg-neutral-900 hover:text-white text-xs font-semibold px-4 py-2.5 transition-colors disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer ${focusRing}`}
                  >
                    {isThisBusy ? (
                      <>
                        <Loader2 size={14} className="animate-spin" /> Opening payment…
                      </>
                    ) : isSignedIn ? (
                      `${p.ctaLabel} — ${price}`
                    ) : (
                      `Sign up to buy — ${price}`
                    )}
                  </button>
                </div>
              );
            })}
          </div>

          <ErrorBanner message={area === "products" ? error : ""} />
          {success && (
            <div
              role="status"
              aria-live="polite"
              className="flex items-start gap-2.5 rounded-[2px] border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800 mt-5 max-w-xl"
            >
              <Check size={16} className="mt-0.5 shrink-0" />
              <span>{success}</span>
            </div>
          )}
        </div>
      </section>

      {/* =================================================
          6. CONDENSED COMPARISON TABLE + TESTIMONIALS
      ================================================= */}
      <section className="border-b border-neutral-200 bg-[#faf9f6]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 md:py-16">
          <SH eyebrow="Compare Plans" title="What changes when you upgrade" />

          <div className="border border-neutral-200 rounded-[2px] overflow-hidden bg-white">
            <div className="grid grid-cols-[1fr_76px_96px] sm:grid-cols-[1fr_110px_130px] bg-neutral-900 text-white">
              <div className="px-4 sm:px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-neutral-300">
                Feature
              </div>
              <div className="px-2 py-3.5 text-xs font-semibold uppercase tracking-wider text-center">
                Free
              </div>
              <div className="px-2 py-3.5 text-xs font-semibold uppercase tracking-wider text-center text-yellow-400 flex items-center justify-center gap-1.5">
                <Crown size={12} /> Premium
              </div>
            </div>

            {comparison.map((row, i) => (
              <div
                key={row.label}
                className={`grid grid-cols-[1fr_76px_96px] sm:grid-cols-[1fr_110px_130px] items-center ${
                  i !== comparison.length - 1 ? "border-b border-neutral-100" : ""
                }`}
              >
                <div className="px-4 sm:px-5 py-3.5 text-sm font-medium text-neutral-800">
                  {row.label}
                </div>
                <div className="px-2 py-3.5 flex justify-center">
                  {row.free ? (
                    <Check size={16} className="text-neutral-500" strokeWidth={2.5} aria-label="Included" />
                  ) : (
                    <X size={14} className="text-neutral-300" strokeWidth={2.5} aria-label="Not included" />
                  )}
                </div>
                <div className="px-2 py-3.5 flex justify-center self-stretch items-center bg-red-50/50">
                  {row.premium ? (
                    <Check size={16} className="text-red-600" strokeWidth={2.5} aria-label="Included" />
                  ) : (
                    <X size={14} className="text-neutral-300" strokeWidth={2.5} aria-label="Not included" />
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14 pt-12 border-t border-neutral-200">
            <SH eyebrow="Reader Notes" title="What premium readers say" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {testimonials.map((t) => (
                <figure
                  key={t.name}
                  className="bg-white border border-neutral-200 rounded-[2px] p-6 flex flex-col"
                >
                  <div className="flex gap-0.5 text-yellow-500" aria-label="5 out of 5 stars">
                    {[0, 1, 2, 3, 4].map((n) => (
                      <Star key={n} size={14} className="fill-current" strokeWidth={0} />
                    ))}
                  </div>
                  <blockquote className="text-[14.5px] text-neutral-700 leading-relaxed flex-1 mt-4">
                    "{t.quote}"
                  </blockquote>
                  <figcaption className="mt-5 pt-4 border-t border-neutral-100 flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-red-50 text-red-600 text-xs font-bold shrink-0"
                    >
                      {t.name
                        .split(" ")
                        .map((w) => w[0])
                        .join("")}
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-neutral-900">{t.name}</span>
                      <span className="block text-xs text-neutral-600 mt-0.5">{t.role}</span>
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =================================================
          7. FAQ + FINAL TRIAL BANNER + FOOTER
      ================================================= */}
      <section className="bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 md:py-16">
          <SH eyebrow="Questions" title="Frequently asked" />

          <Accordion type="single" collapsible className="border-t border-neutral-200">
            {faqs.map((f, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border-b border-neutral-200">
                <AccordionTrigger className="text-[15px] font-semibold text-neutral-900 hover:no-underline py-4 text-left">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-neutral-600 leading-relaxed pb-4">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {!isLoading && !isPremium && (
        <section className="relative overflow-hidden bg-black text-white">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(220,38,38,0.28),transparent_55%)]"
          />
          <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-14 md:py-16 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-center md:text-left">
              <h2 className="font-serif text-[28px] md:text-[34px] font-bold leading-[1.15]">
                Start your 30-day free trial today.
              </h2>
              <p className="text-neutral-300 text-sm mt-2.5 flex items-center justify-center md:justify-start gap-2">
                <Smartphone size={14} /> Works on web and mobile. Cancel anytime in 1 click.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0">
              <button
                type="button"
                onClick={handleTrial}
                disabled={busy}
                className={`bg-red-600 hover:bg-red-700 text-white text-sm font-semibold px-8 py-3.5 rounded-[2px] transition-colors flex items-center gap-2 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer ${focusRing}`}
              >
                {trialBusy ? (
                  <>
                    <Loader2 size={15} className="animate-spin" /> Starting trial...
                  </>
                ) : (
                  <>
                    Start free trial <ChevronRight size={15} />
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={scrollToPricing}
                className="text-sm text-neutral-300 hover:text-white underline underline-offset-4 transition-colors cursor-pointer"
              >
                See plans
              </button>
            </div>
          </div>
        </section>
      )}

      <Footer />

      {/* Mobile sticky bar */}
      {showStickyBar && (
        <div className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-white/10 bg-black/95 backdrop-blur px-4 py-3 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-yellow-400">
              {selectedPlan.toUpperCase()}
            </p>
            <p className="text-white text-sm truncate">
              {selectedPlanPricing.price}{" "}
              <span className="text-neutral-300 font-medium">{selectedPlanPricing.cadence}</span>
            </p>
          </div>
          <button
            type="button"
            onClick={() => handleChoosePlan(selectedPlan)}
            disabled={busy}
            className="shrink-0 bg-red-600 hover:bg-red-700 text-white text-sm font-semibold px-5 py-2.5 rounded-[2px] transition-colors flex items-center gap-2 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {busy ? (
              <>
                <Loader2 size={14} className="animate-spin" /> Please wait…
              </>
            ) : isSignedIn ? (
              <>
                Continue <ChevronRight size={14} />
              </>
            ) : (
              "Sign up"
            )}
          </button>
        </div>
      )}
    </div>
  );
}
