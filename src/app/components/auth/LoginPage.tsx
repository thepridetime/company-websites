import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router";
import { useAuth } from "../../context/AuthContext";
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  AlertCircle,
  CheckCircle2,
  ShieldCheck,
  BookMarked,
  Newspaper,
  ArrowLeft,
  Star,
} from "lucide-react";
import { PrideLogo } from "../PrideLogo";
import newsprintBg from "../../../imports/login-newsprint-bg.jpg";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3 0 5.7 1.1 7.8 2.9l5.7-5.7C34.1 6.1 29.3 4 24 4C12.9 4 4 12.9 4 24s8.9 20 20 20s20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3 0 5.7 1.1 7.8 2.9l5.7-5.7C34.1 6.1 29.3 4 24 4C16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 10-2 13.6-5.2l-6.3-5.3C29.2 35.1 26.7 36 24 36c-5.3 0-9.8-3.3-11.5-8l-6.5 5C9.4 39.5 16.1 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-1.1 3.1-3.3 5.5-6.1 6.9l6.3 5.3C39.2 36.8 44 31 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}

function AppleIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
    </svg>
  );
}

const perks = [
  {
    icon: Newspaper,
    title: "50M+ global readers trust our reporting",
    desc: "Unbiased, deeply investigated coverage across markets, tech, and geopolitics.",
  },
  {
    icon: BookMarked,
    title: "Save articles & pick up on any device",
    desc: "Your Reading History & bookmarks instantly synced across web, mobile, and tablet.",
  },
  {
    icon: ShieldCheck,
    title: "Ad-free reading & exclusive reports",
    desc: "Unrestricted access to the Pride Times Premium network, newsletters, and archives.",
  },
];

export function LoginPage() {
  const { signIn, signInWithGoogle, authError, clearAuthError, resetPassword, isLoading } = useAuth();
  const navigate = useNavigate();
  const [googleLoading, setGoogleLoading] = useState(false);

  const handleGoogle = async () => {
    setError("");
    setGoogleLoading(true);
    const result = await signInWithGoogle();
    if (!result.success) {
      setGoogleLoading(false);
      setError(result.error ?? "Could not start Google sign-in. Please try again.");
    }
  };

  useEffect(() => {
    if (authError) {
      setError(authError);
      clearAuthError();
    }
  }, [authError, clearAuthError]);

  const location = useLocation();
  const redirectTo = (location.state as { from?: string } | null)?.from || "/dashboard";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<{ email?: string; password?: string }>({});
  const [resetSent, setResetSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const next: typeof fieldErrors = {};
    if (!email) next.email = "Email is required.";
    else if (!EMAIL_RE.test(email)) next.email = "Enter a valid email address.";
    if (!password) next.password = "Password is required.";
    setFieldErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setResetSent(false);
    if (!validate()) return;

    setSubmitting(true);
    const result = await signIn(email, password);
    setSubmitting(false);

    if (result.success) {
      navigate(redirectTo, { replace: true });
    } else {
      setError(result.error ?? "Invalid email or password.");
    }
  };

  const handleForgotPassword = async () => {
    setError("");
    setResetSent(false);
    if (!email || !EMAIL_RE.test(email)) {
      setFieldErrors((f) => ({ ...f, email: "Enter your email above first." }));
      return;
    }
    const result = await resetPassword(email);
    if (!result.success) {
      setError(result.error || "Failed to send reset email.");
      return;
    }
    setResetSent(true);
  };

  return (
    <div className="min-h-screen w-full flex flex-col lg:flex-row bg-[#FAF8F5]">
      {/* =================================================
          DESKTOP LEFT PANEL (45% - Newsprint + Dark Overlay)
      ================================================= */}
      <aside
        className="hidden lg:flex lg:w-[45%] min-h-screen flex-col justify-between px-7 py-7 xl:px-10 xl:py-8 2xl:px-12 2xl:py-10 relative overflow-hidden bg-[#0A090B] text-white bg-cover bg-center"
        style={{ backgroundImage: `url(${newsprintBg})` }}
      >
        {/* Dark gradient + subtle crimson glow */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(10, 9, 11, 0.86), rgba(10, 9, 11, 0.95))",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -right-20 h-96 w-96 rounded-full blur-3xl"
          style={{ background: "rgba(197, 22, 36, 0.14)" }}
        />

        {/* Top masthead & award badge */}
        <div className="relative z-10 flex items-center justify-between gap-3">
          <Link to="/" className="inline-flex items-center gap-2.5 min-w-0">
            <PrideLogo className="h-7 w-7 xl:h-8 xl:w-8 shrink-0" />
            <div className="min-w-0">
              <span className="font-serif font-extrabold text-[15px] xl:text-[17px] tracking-wide block leading-none text-white whitespace-nowrap">
                THE <span className="text-[#C51624]">PRIDE</span> TIMES
              </span>
              <span className="text-[8.5px] xl:text-[9px] uppercase tracking-[0.09em] text-neutral-400 block mt-1 whitespace-nowrap">
                Est. 2012 &bull; Independent Journalism &amp; Global Insights
              </span>
            </div>
          </Link>
          <span className="inline-flex items-center gap-1 rounded-full border border-[#C51624]/40 bg-[#C51624]/15 px-2.5 py-1 text-[9px] xl:text-[9.5px] font-semibold uppercase tracking-[0.06em] text-red-200 shrink-0 whitespace-nowrap">
            <Star size={9} className="fill-current text-[#C51624]" /> Award-Winning Reporting
          </span>
        </div>

        {/* Center headline, feature cards & testimonial */}
        <div className="relative z-10 my-auto py-6 w-full max-w-[460px]">
          <div className="h-[2px] w-7 bg-[#C51624] mb-4" />
          <h2 className="font-serif font-bold text-[26px] xl:text-[30px] leading-[1.2] text-white mb-6">
            Journalism you can trust, right where you left off.
          </h2>

          <div className="flex flex-col gap-2.5">
            {perks.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="flex items-start gap-3 rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3 backdrop-blur-xs"
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#C51624]/15 text-[#C51624]">
                  <Icon size={15} />
                </div>
                <div>
                  <p className="text-[13px] font-semibold text-white leading-snug">{title}</p>
                  <p className="text-[11px] text-neutral-400 mt-0.5 leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>

          <blockquote className="mt-6">
            <p className="font-serif italic text-[13px] text-neutral-300 leading-relaxed">
              "The best editorial dashboard for tracking global markets and tech."
            </p>
            <footer className="text-[11px] text-neutral-400 mt-1">
              — Priya S., Premium Member
            </footer>
          </blockquote>
        </div>

        {/* Footer links */}
        <div className="relative z-10 flex flex-wrap items-center gap-2 text-[11px] text-neutral-500">
          <span>© 2026 The Pride Times. All rights reserved.</span>
          <span>&bull;</span>
          <Link to="/terms" className="hover:text-neutral-300 transition-colors">Terms</Link>
          <span>&bull;</span>
          <Link to="/privacy" className="hover:text-neutral-300 transition-colors">Privacy Policy</Link>
          <span>&bull;</span>
          <Link to="/contact" className="hover:text-neutral-300 transition-colors">Support</Link>
        </div>
      </aside>

      {/* =================================================
          MOBILE STICKY HEADER + COMPACT TEASER (< 1024px)
      ================================================= */}
      <div className="lg:hidden">
        <header className="sticky top-0 z-30 h-14 bg-[#0A090B] text-white px-4 flex items-center justify-between border-b border-white/10">
          <Link
            to="/"
            aria-label="Back to Home"
            className="flex h-9 w-9 items-center justify-center rounded-full text-neutral-300 hover:bg-white/10 hover:text-white transition"
          >
            <ArrowLeft size={17} />
          </Link>
          <Link to="/" className="flex items-center gap-2">
            <PrideLogo className="h-6 w-6 shrink-0" />
            <span className="font-serif font-extrabold text-sm tracking-wide text-white leading-none">
              THE <span className="text-[#C51624]">PRIDE</span> TIMES
            </span>
          </Link>
          <Link
            to="/contact"
            className="text-[11px] font-medium text-neutral-300 hover:text-white transition px-1"
          >
            Help
          </Link>
        </header>

        <div
          className="relative h-[104px] sm:h-[116px] flex flex-col justify-center px-5 bg-[#0A090B] text-white bg-cover bg-center"
          style={{ backgroundImage: `url(${newsprintBg})` }}
        >
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to bottom, rgba(10, 9, 11, 0.8), rgba(10, 9, 11, 0.92))",
            }}
          />
          <div className="relative z-10">
            <h2 className="font-serif text-base sm:text-lg font-bold text-white leading-snug">
              Journalism you can trust.
            </h2>
            <span className="mt-1.5 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 text-[10.5px] text-neutral-200">
              <Star size={10} className="fill-current text-[#C51624]" /> 50M+ readers trust our reporting
            </span>
          </div>
        </div>
      </div>

      {/* =================================================
          RIGHT FORM PANEL (55% Desktop / Full Mobile)
      ================================================= */}
      <main className="flex-1 lg:w-[55%] flex flex-col justify-between bg-[#FAF8F5] px-4 py-5 sm:px-8 sm:py-8 lg:px-10 lg:py-7 xl:px-12 xl:py-8">
        {/* Desktop top-right utility nav */}
        <div className="hidden lg:flex w-full items-center justify-end gap-3 text-xs font-medium text-[#525252] pb-4">
          <Link to="/" className="inline-flex items-center gap-1.5 hover:text-[#111111] transition-colors">
            <ArrowLeft size={12} /> Back to Home
          </Link>
          <span className="text-[#D4D0C8]" aria-hidden="true">|</span>
          <Link to="/contact" className="hover:text-[#111111] transition-colors">
            Help &amp; Support
          </Link>
        </div>

        {/* Centered Login Card */}
        <div className="my-auto flex items-center justify-center py-2">
          <div className="w-full max-w-[420px] rounded-2xl border border-[#E5E3DF] bg-white p-5 sm:p-7 xl:p-8 shadow-[0_10px_30px_rgba(0,0,0,0.03),0_1px_3px_rgba(0,0,0,0.02)]">
            <div className="text-center mb-5">
              <h1 className="font-serif font-semibold text-xl sm:text-[22px] leading-tight text-[#111111] inline-flex items-center gap-1.5">
                Welcome back
                <span className="h-1.5 w-1.5 rounded-full bg-[#C51624] -mt-2.5" aria-hidden="true" />
              </h1>
              <p className="font-sans text-[13px] leading-relaxed text-[#525252] mt-1">
                Sign in to access your Pride Times account
              </p>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-2.5 mb-4 flex items-start gap-2">
                <AlertCircle size={14} className="text-[#C51624] mt-0.5 flex-shrink-0" />
                <p className="text-xs text-red-700">{error}</p>
              </div>
            )}
            {resetSent && (
              <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-2.5 mb-4 flex items-start gap-2">
                <CheckCircle2 size={14} className="text-emerald-600 mt-0.5 flex-shrink-0" />
                <p className="text-xs text-emerald-700">
                  Password reset email sent to <span className="font-medium">{email}</span>. Check your inbox.
                </p>
              </div>
            )}

            {/* Social Login Buttons (Stacked on mobile, side-by-side on desktop) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={handleGoogle}
                disabled={googleLoading}
                className="flex items-center justify-center gap-2 w-full h-[42px] sm:h-[40px] border border-[#DCD9D4] bg-white rounded-lg text-[13px] font-medium text-[#111111] hover:bg-neutral-50 transition-colors disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
              >
                <GoogleIcon />
                <span>{googleLoading ? "Redirecting…" : "Continue with Google"}</span>
              </button>
              <button
                type="button"
                onClick={() => setError("Apple Sign-In is coming soon. Please continue with Google or email.")}
                className="flex items-center justify-center gap-2 w-full h-[42px] sm:h-[40px] border border-[#DCD9D4] bg-white rounded-lg text-[13px] font-medium text-[#111111] hover:bg-neutral-50 transition-colors cursor-pointer"
              >
                <AppleIcon />
                <span>Continue with Apple</span>
              </button>
            </div>

            <div className="flex items-center gap-3 my-4">
              <div className="flex-1 border-t border-[#E5E3DF]" />
              <span className="text-[10.5px] font-medium uppercase tracking-wider text-[#737373]">
                Or continue with email
              </span>
              <div className="flex-1 border-t border-[#E5E3DF]" />
            </div>

            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-3.5">
              <div>
                <label className="font-sans font-medium tracking-wider text-[11px] text-[#525252] uppercase block mb-1.5">
                  Email Address
                </label>
                <div className="relative">
                  <Mail size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (fieldErrors.email) setFieldErrors((f) => ({ ...f, email: undefined }));
                    }}
                    placeholder="you@example.com"
                    aria-invalid={!!fieldErrors.email}
                    className={`w-full h-[44px] sm:h-[42px] bg-white border rounded-lg px-3 pl-9 text-[15px] sm:text-[13px] text-[#111111] outline-none transition-colors ${
                      fieldErrors.email
                        ? "border-red-400 focus:border-[#C51624]"
                        : "border-[#D1D1D1] focus:border-[#C51624]"
                    }`}
                  />
                </div>
                {fieldErrors.email && <p className="text-[11px] text-[#C51624] mt-1">{fieldErrors.email}</p>}
              </div>

              <div>
                <label className="font-sans font-medium tracking-wider text-[11px] text-[#525252] uppercase block mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <Lock size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (fieldErrors.password) setFieldErrors((f) => ({ ...f, password: undefined }));
                    }}
                    placeholder="Enter password"
                    aria-invalid={!!fieldErrors.password}
                    className={`w-full h-[44px] sm:h-[42px] bg-white border rounded-lg px-3 pl-9 pr-9 text-[15px] sm:text-[13px] text-[#111111] outline-none transition-colors ${
                      fieldErrors.password
                        ? "border-red-400 focus:border-[#C51624]"
                        : "border-[#D1D1D1] focus:border-[#C51624]"
                    }`}
                  />
                  <button
                    type="button"
                    tabIndex={-1}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-700 cursor-pointer"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                  </button>
                </div>
                {fieldErrors.password && <p className="text-[11px] text-[#C51624] mt-1">{fieldErrors.password}</p>}
              </div>

              <div className="flex items-center justify-between min-h-[36px]">
                <label className="flex items-center gap-2 text-xs text-[#525252] cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                    className="w-3.5 h-3.5 accent-[#C51624] rounded"
                  />
                  Remember me
                </label>
                <button
                  type="button"
                  className="text-xs font-medium text-[#C51624] hover:underline cursor-pointer"
                  onClick={handleForgotPassword}
                >
                  Forgot password?
                </button>
              </div>

              <button
                type="submit"
                disabled={isLoading || submitting}
                className="w-full h-[44px] sm:h-[42px] bg-[#C51624] hover:bg-[#A8121E] text-white rounded-lg text-[13px] font-semibold transition-colors disabled:opacity-50 flex items-center justify-center cursor-pointer"
              >
                {isLoading || submitting ? (
                  <span className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Signing in...
                  </span>
                ) : (
                  "Sign In"
                )}
              </button>
            </form>

            <div className="mt-4 text-center">
              <p className="text-xs text-[#525252]">
                New to The Pride Times?{" "}
                <Link to="/signup" className="font-semibold text-[#C51624] hover:underline">
                  Create free account
                </Link>
              </p>
            </div>

            <p className="mt-5 pt-4 border-t border-[#E5E3DF] flex items-center justify-center gap-1.5 text-[11px] text-[#737373]">
              <Lock size={11} className="shrink-0" />
              <span>Secured with 256-bit encryption &bull; Verified by Pride Times Security</span>
            </p>
          </div>
        </div>

        <div className="hidden lg:block" aria-hidden="true" />
      </main>
    </div>
  );
}
