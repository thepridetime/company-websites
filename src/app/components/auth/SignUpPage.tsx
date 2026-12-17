import { useMemo, useState, useEffect } from "react";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../../context/AuthContext";
import {
  Eye,
  EyeOff,
  AlertCircle,
  CheckCircle2,
  Mail,
  User,
  Lock,
  Globe2,
  Newspaper,
  BookMarked,
  ShieldCheck,
  ArrowLeft,
  Star,
} from "lucide-react";
import { PrideLogo } from "../PrideLogo";
import { supabase } from "../../../lib/supabase";
import newsprintBg from "../../../imports/login-newsprint-bg.jpg";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const countries = ["India", "United States", "United Kingdom", "Singapore", "UAE", "Other"];

const perks = [
  { icon: Newspaper, text: "50M+ readers trust our reporting every month" },
  { icon: BookMarked, text: "Save articles and pick up where you left off, on any device" },
  { icon: ShieldCheck, text: "Ad-free reading and exclusive investigative reports with Premium" },
];

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 48 48">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3 0 5.7 1.1 7.8 2.9l5.7-5.7C34.1 6.1 29.3 4 24 4C12.9 4 4 12.9 4 24s8.9 20 20 20s20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3 0 5.7 1.1 7.8 2.9l5.7-5.7C34.1 6.1 29.3 4 24 4C16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 10-2 13.6-5.2l-6.3-5.3C29.2 35.1 26.7 36 24 36c-5.3 0-9.8-3.3-11.5-8l-6.5 5C9.4 39.5 16.1 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-1.1 3.1-3.3 5.5-6.1 6.9l6.3 5.3C39.2 36.8 44 31 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}

/** Simple 0–4 strength score: length + character variety. */
function scorePassword(pw: string): number {
  if (!pw) return 0;
  let score = 0;
  if (pw.length >= 8) score++;
  if (pw.length >= 12) score++;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score++;
  if (/\d/.test(pw) && /[^A-Za-z0-9]/.test(pw)) score++;
  return Math.min(score, 4);
}

const STRENGTH_LABEL = ["Too short", "Weak", "Fair", "Good", "Strong"];
const STRENGTH_COLOR = ["bg-gray-200", "bg-red-500", "bg-amber-500", "bg-lime-500", "bg-emerald-500"];

export function SignUpPage() {
  const { signUp, signInWithGoogle, authError, clearAuthError, isLoading } = useAuth();
  const navigate = useNavigate();
  const [googleLoading, setGoogleLoading] = useState(false);

  const handleGoogle = async () => {
    setError("");
    setGoogleLoading(true);

    const result = await signInWithGoogle();

    // On success the browser leaves for Google, so only failures come back.
    if (!result.success) {
      setGoogleLoading(false);
      setError(result.error ?? "Could not start Google sign-in. Please try again.");
    }
  };

  // Show a Google/Supabase error that came back in the URL after the redirect.
  useEffect(() => {
    if (authError) {
      setError(authError);
      clearAuthError();
    }
  }, [authError, clearAuthError]);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [country, setCountry] = useState("India");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [resending, setResending] = useState(false);
  const [resent, setResent] = useState(false);

  const strength = useMemo(() => scorePassword(password), [password]);

  const validate = () => {
    const next: Record<string, string> = {};
    if (!firstName.trim()) next.firstName = "Required";
    if (!lastName.trim()) next.lastName = "Required";
    if (!email) next.email = "Email is required.";
    else if (!EMAIL_RE.test(email)) next.email = "Enter a valid email address.";
    if (!password) next.password = "Password is required.";
    else if (password.length < 8) next.password = "At least 8 characters.";
    if (confirmPassword !== password) next.confirmPassword = "Passwords don't match.";
    if (!agreed) next.agreed = "You must agree to continue.";
    setFieldErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!validate()) return;

    setSubmitting(true);
    const result = await signUp(email, password, {
      name: `${firstName} ${lastName}`.trim(),
      country,
    });
    setSubmitting(false);

    if (!result.success) {
      setError(result.error ?? "Could not create your account. Please try again.");
      return;
    }

    if (result.needsEmailConfirmation === false) {
      // Project has email confirmation off — user is already signed in.
      navigate("/dashboard", { replace: true });
      return;
    }

    setSuccess(true);
  };

  const handleResend = async () => {
    setResending(true);
    setResent(false);
    const { error } = await supabase.auth.resend({
      type: "signup",
      email,
      options: { emailRedirectTo: `${window.location.origin}/login` },
    });
    setResending(false);
    if (!error) setResent(true);
  };

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <div className="w-full max-w-md bg-white border border-gray-200 rounded-lg shadow-sm p-8 text-center">
          <CheckCircle2 size={36} className="text-emerald-600 mx-auto mb-4" />
          <h1 className="text-xl">Check your inbox</h1>
          <p className="text-sm text-gray-500 mt-2 leading-relaxed">
            We've sent a confirmation link to <span className="text-gray-900 font-medium">{email}</span>. Verify
            your email to activate your account.
          </p>

          <button
            onClick={handleResend}
            disabled={resending}
            className="text-xs text-red-600 hover:underline mt-4 disabled:opacity-50"
          >
            {resending ? "Resending..." : "Didn't get it? Resend email"}
          </button>
          {resent && <p className="text-[11px] text-emerald-600 mt-1">Confirmation email resent.</p>}

          <Link
            to="/login"
            className="block mt-6 bg-black text-white text-sm px-6 py-2.5 rounded hover:bg-gray-800 transition-colors"
          >
            Back to Sign In
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full flex flex-col lg:flex-row bg-[#FAF8F5]">
      {/* ── Left brand panel (desktop 45%) ───────────────────── */}
      <aside
        className="hidden lg:flex lg:w-[45%] min-h-screen flex-col justify-between px-7 py-7 xl:px-10 xl:py-8 2xl:px-12 2xl:py-10 relative overflow-hidden bg-[#0A090B] text-white bg-cover bg-center"
        style={{ backgroundImage: `url(${newsprintBg})` }}
      >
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
            <Star size={9} className="fill-current text-[#C51624]" /> Free Membership
          </span>
        </div>

        <div className="relative z-10 my-auto py-6 w-full max-w-[460px]">
          <div className="h-[2px] w-7 bg-[#C51624] mb-4" />
          <h2 className="font-serif font-bold text-[26px] xl:text-[30px] leading-[1.2] text-white mb-6">
            Join 50M+ readers. Free forever, premium optional.
          </h2>
          <div className="flex flex-col gap-2.5">
            {perks.map(({ icon: Icon, text }) => (
              <div
                key={text}
                className="flex items-start gap-3 rounded-xl border border-white/[0.08] bg-white/[0.03] p-3 xl:p-3.5 backdrop-blur-xs"
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#C51624]/15 text-[#C51624]">
                  <Icon size={15} />
                </div>
                <p className="text-[12.5px] text-neutral-200 leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>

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

      {/* ── Mobile sticky header (< 1024px) ───────────────────── */}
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
              Join 50M+ readers today.
            </h2>
            <span className="mt-1.5 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 text-[10.5px] text-neutral-200">
              <Star size={10} className="fill-current text-[#C51624]" /> Free forever, premium optional
            </span>
          </div>
        </div>
      </div>

      {/* ── Right form panel (55% desktop) ───────────────────── */}
      <main className="flex-1 lg:w-[55%] flex flex-col justify-between bg-[#FAF8F5] px-4 py-5 sm:px-8 sm:py-8 lg:px-10 lg:py-7 xl:px-12 xl:py-8">
        <div className="hidden lg:flex w-full items-center justify-end gap-3 text-xs font-medium text-[#525252] pb-4">
          <Link to="/" className="inline-flex items-center gap-1.5 hover:text-[#111111] transition-colors">
            <ArrowLeft size={12} /> Back to Home
          </Link>
          <span className="text-[#D4D0C8]" aria-hidden="true">|</span>
          <Link to="/contact" className="hover:text-[#111111] transition-colors">
            Help &amp; Support
          </Link>
        </div>

        <div className="my-auto flex items-center justify-center py-2">
          <div className="w-full max-w-[440px] rounded-2xl border border-[#E5E3DF] bg-white p-5 sm:p-7 xl:p-8 shadow-[0_10px_30px_rgba(0,0,0,0.03),0_1px_3px_rgba(0,0,0,0.02)]">
            <div className="mb-5">
              <h1 className="font-serif font-semibold text-xl sm:text-[22px] leading-tight text-[#111111]">
                Create your account
              </h1>
              <p className="text-[13px] text-[#525252] mt-1">
                Join 50M+ readers. Free forever, premium optional.
              </p>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-2.5 mb-4 flex items-start gap-2">
                <AlertCircle size={14} className="text-[#C51624] mt-0.5 flex-shrink-0" />
                <p className="text-xs text-red-700">{error}</p>
              </div>
            )}

            <button
              type="button"
              onClick={handleGoogle}
              disabled={googleLoading}
              className="flex items-center justify-center gap-2 w-full h-[42px] sm:h-[40px] border border-[#DCD9D4] bg-white rounded-lg text-[13px] font-medium text-[#111111] hover:bg-neutral-50 transition-colors disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
            >
              <GoogleIcon />
              {googleLoading ? "Redirecting to Google…" : "Continue with Google"}
            </button>

            <div className="flex items-center gap-3 my-4">
              <div className="flex-1 border-t border-[#E5E3DF]" />
              <span className="text-[10.5px] font-medium uppercase tracking-wider text-[#737373]">
                Or sign up with email
              </span>
              <div className="flex-1 border-t border-[#E5E3DF]" />
            </div>

            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-medium text-[#525252] uppercase tracking-wider block mb-1.5">First Name</label>
                  <div className="relative">
                    <User size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
                    <input
                      type="text"
                      value={firstName}
                      onChange={(e) => {
                        setFirstName(e.target.value);
                        if (fieldErrors.firstName) setFieldErrors((f) => ({ ...f, firstName: "" }));
                      }}
                      placeholder="John"
                      className={`w-full h-[44px] sm:h-[42px] bg-white border rounded-lg px-3 pl-9 text-[15px] sm:text-[13px] text-[#111111] outline-none transition-colors ${
                        fieldErrors.firstName ? "border-red-400 focus:border-[#C51624]" : "border-[#D1D1D1] focus:border-[#C51624]"
                      }`}
                    />
                  </div>
                </div>
                <div>
                  <label className="text-[11px] font-medium text-[#525252] uppercase tracking-wider block mb-1.5">Last Name</label>
                  <input
                    type="text"
                    value={lastName}
                    onChange={(e) => {
                      setLastName(e.target.value);
                      if (fieldErrors.lastName) setFieldErrors((f) => ({ ...f, lastName: "" }));
                    }}
                    placeholder="Smith"
                    className={`w-full h-[44px] sm:h-[42px] bg-white border rounded-lg px-3 text-[15px] sm:text-[13px] text-[#111111] outline-none transition-colors ${
                      fieldErrors.lastName ? "border-red-400 focus:border-[#C51624]" : "border-[#D1D1D1] focus:border-[#C51624]"
                    }`}
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] font-medium text-[#525252] uppercase tracking-wider block mb-1.5">Email</label>
                <div className="relative">
                  <Mail size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (fieldErrors.email) setFieldErrors((f) => ({ ...f, email: "" }));
                    }}
                    placeholder="you@example.com"
                    className={`w-full h-[44px] sm:h-[42px] bg-white border rounded-lg px-3 pl-9 text-[15px] sm:text-[13px] text-[#111111] outline-none transition-colors ${
                      fieldErrors.email ? "border-red-400 focus:border-[#C51624]" : "border-[#D1D1D1] focus:border-[#C51624]"
                    }`}
                  />
                </div>
                {fieldErrors.email && <p className="text-[11px] text-[#C51624] mt-1">{fieldErrors.email}</p>}
              </div>

              <div>
                <label className="text-[11px] font-medium text-[#525252] uppercase tracking-wider block mb-1.5">Password</label>
                <div className="relative">
                  <Lock size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (fieldErrors.password) setFieldErrors((f) => ({ ...f, password: "" }));
                    }}
                    placeholder="Min 8 characters"
                    className={`w-full h-[44px] sm:h-[42px] bg-white border rounded-lg px-3 pl-9 pr-9 text-[15px] sm:text-[13px] text-[#111111] outline-none transition-colors ${
                      fieldErrors.password ? "border-red-400 focus:border-[#C51624]" : "border-[#D1D1D1] focus:border-[#C51624]"
                    }`}
                  />
                  <button
                    type="button"
                    tabIndex={-1}
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-700 cursor-pointer"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                  </button>
                </div>

                {password.length > 0 && (
                  <div className="mt-1.5">
                    <div className="flex gap-1">
                      {[0, 1, 2, 3].map((i) => (
                        <div
                          key={i}
                          className={`h-1 flex-1 rounded-full transition-colors ${
                            i < strength ? STRENGTH_COLOR[strength] : "bg-gray-150"
                          }`}
                        />
                      ))}
                    </div>
                    <p className="text-[11px] text-gray-500 mt-1">{STRENGTH_LABEL[strength]}</p>
                  </div>
                )}
                {fieldErrors.password && <p className="text-[11px] text-[#C51624] mt-1">{fieldErrors.password}</p>}
              </div>

              <div>
                <label className="text-[11px] font-medium text-[#525252] uppercase tracking-wider block mb-1.5">
                  Confirm Password
                </label>
                <div className="relative">
                  <Lock size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
                  <input
                    type={showConfirm ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) => {
                      setConfirmPassword(e.target.value);
                      if (fieldErrors.confirmPassword) setFieldErrors((f) => ({ ...f, confirmPassword: "" }));
                    }}
                    placeholder="Re-enter password"
                    className={`w-full h-[44px] sm:h-[42px] bg-white border rounded-lg px-3 pl-9 pr-9 text-[15px] sm:text-[13px] text-[#111111] outline-none transition-colors ${
                      fieldErrors.confirmPassword ? "border-red-400 focus:border-[#C51624]" : "border-[#D1D1D1] focus:border-[#C51624]"
                    }`}
                  />
                  <button
                    type="button"
                    tabIndex={-1}
                    onClick={() => setShowConfirm(!showConfirm)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-700 cursor-pointer"
                    aria-label={showConfirm ? "Hide password" : "Show password"}
                  >
                    {showConfirm ? <EyeOff size={14} /> : <Eye size={14} />}
                  </button>
                </div>
                {fieldErrors.confirmPassword && (
                  <p className="text-[11px] text-[#C51624] mt-1">{fieldErrors.confirmPassword}</p>
                )}
              </div>

              <div>
                <label className="text-[11px] font-medium text-[#525252] uppercase tracking-wider block mb-1.5">Country</label>
                <div className="relative">
                  <Globe2 size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none" />
                  <select
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full h-[44px] sm:h-[42px] border border-[#D1D1D1] focus:border-[#C51624] rounded-lg px-3 pl-9 text-[15px] sm:text-[13px] text-[#111111] outline-none bg-white transition-colors appearance-none"
                  >
                    {countries.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="flex items-start gap-2 text-xs text-[#525252] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={agreed}
                    onChange={(e) => {
                      setAgreed(e.target.checked);
                      if (fieldErrors.agreed) setFieldErrors((f) => ({ ...f, agreed: "" }));
                    }}
                    className="w-3.5 h-3.5 mt-0.5 accent-[#C51624] rounded"
                  />
                  <span>
                    I agree to The Pride Times{" "}
                    <Link to="/Terms" className="text-[#C51624] hover:underline">
                      Terms of Service
                    </Link>{" "}
                    and{" "}
                    <Link to="/Privacy" className="text-[#C51624] hover:underline">
                      Privacy Policy
                    </Link>
                  </span>
                </label>
                {fieldErrors.agreed && <p className="text-[11px] text-[#C51624] mt-1">{fieldErrors.agreed}</p>}
              </div>

              <button
                type="submit"
                disabled={isLoading || submitting}
                className="w-full h-[44px] sm:h-[42px] bg-[#C51624] hover:bg-[#A8121E] text-white rounded-lg text-[13px] font-semibold transition-colors disabled:opacity-50 flex items-center justify-center cursor-pointer"
              >
                {isLoading || submitting ? (
                  <span className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Creating account...
                  </span>
                ) : (
                  "Create Free Account"
                )}
              </button>
            </form>

            <div className="mt-4 text-center">
              <p className="text-xs text-[#525252]">
                Already have an account?{" "}
                <Link to="/login" className="font-semibold text-[#C51624] hover:underline">
                  Sign in
                </Link>
              </p>
            </div>
          </div>
        </div>
        <div className="hidden lg:block" aria-hidden="true" />
      </main>
    </div>
  );
}
