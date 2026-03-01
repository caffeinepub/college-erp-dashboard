import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useRouter } from "@tanstack/react-router";
import {
  ArrowRight,
  Eye,
  EyeOff,
  GraduationCap,
  Lock,
  Mail,
  Sparkles,
} from "lucide-react";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";

/* ── Floating orbs with IDs to avoid array-index key ── */
const ORBS = [
  {
    id: "o1",
    w: 420,
    h: 420,
    top: "-10%",
    left: "-8%",
    dur: "22s",
    delay: "0s",
    color: "oklch(0.55 0.18 240 / 0.12)",
  },
  {
    id: "o2",
    w: 320,
    h: 320,
    top: "60%",
    right: "-5%",
    dur: "18s",
    delay: "4s",
    color: "oklch(0.65 0.18 200 / 0.10)",
  },
  {
    id: "o3",
    w: 200,
    h: 200,
    top: "40%",
    left: "5%",
    dur: "14s",
    delay: "2s",
    color: "oklch(0.55 0.2 295 / 0.08)",
  },
  {
    id: "o4",
    w: 160,
    h: 160,
    top: "15%",
    right: "15%",
    dur: "20s",
    delay: "6s",
    color: "oklch(0.72 0.18 200 / 0.09)",
  },
  {
    id: "o5",
    w: 90,
    h: 90,
    top: "78%",
    left: "30%",
    dur: "11s",
    delay: "1s",
    color: "oklch(0.72 0.16 220 / 0.12)",
  },
];

/* Dot-grid mesh overlay — pure CSS, no images */
function MeshOverlay() {
  return (
    <div
      className="absolute inset-0 pointer-events-none"
      style={{
        backgroundImage: `
          radial-gradient(circle, oklch(0.72 0.18 200 / 0.06) 1px, transparent 1px)
        `,
        backgroundSize: "36px 36px",
      }}
    />
  );
}

function FloatingOrbs() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {ORBS.map((o) => (
        <div
          key={o.id}
          className="absolute rounded-full blur-3xl animate-float"
          style={{
            width: o.w,
            height: o.h,
            top: o.top,
            left: o.left,
            right: o.right,
            background: o.color,
            animationDuration: o.dur,
            animationDelay: o.delay,
          }}
        />
      ))}
    </div>
  );
}

export function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const router = useRouter();

  async function handleSubmit(e) {
    e.preventDefault();
    setIsLoading(true);
    const result = await login(email, password);
    setIsLoading(false);
    if (result.success) {
      router.navigate({ to: "/dashboard" });
    }
  }

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[oklch(0.09_0.03_265)]">
      {/* BG photo */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{
          backgroundImage:
            "url('/assets/generated/login-bg.dim_1920x1080.jpg')",
        }}
      />
      {/* Rich layered overlay — two-stop directional */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.09 0.04 265 / 0.96) 0%, oklch(0.07 0.03 210 / 0.88) 100%)",
        }}
      />

      <MeshOverlay />
      <FloatingOrbs />

      {/* Horizontal light streak */}
      <div
        className="absolute top-1/2 left-0 right-0 h-px -translate-y-32 pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, transparent, oklch(0.72 0.18 200 / 0.15), transparent)",
        }}
      />

      {/* ── Card ── */}
      <div className="relative z-10 w-full max-w-[420px] mx-5 animate-slide-up">
        {/* Outer glow ring */}
        <div
          className="absolute -inset-px rounded-[20px] pointer-events-none"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.72 0.18 200 / 0.3), oklch(0.55 0.18 240 / 0.1) 60%, transparent)",
          }}
        />

        <div
          className="relative rounded-[20px] p-8 overflow-hidden"
          style={{
            background: "oklch(0.14 0.03 265 / 0.8)",
            backdropFilter: "blur(24px) saturate(1.6)",
            WebkitBackdropFilter: "blur(24px) saturate(1.6)",
            border: "1px solid oklch(0.72 0.18 200 / 0.18)",
          }}
        >
          {/* Inner top-left light leak */}
          <div
            className="absolute top-0 left-0 w-48 h-48 pointer-events-none rounded-[20px] opacity-40"
            style={{
              background:
                "radial-gradient(circle at top left, oklch(0.72 0.18 200 / 0.12), transparent 60%)",
            }}
          />

          {/* ── Header ── */}
          <div className="relative flex flex-col items-center mb-9">
            {/* Logo — matching shapes: rounded-2xl icon in rounded-2xl container */}
            <div className="relative mb-5">
              {/* Outer ring — same shape as icon */}
              <div
                className="absolute -inset-2 rounded-[20px] animate-pulse-ring"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.65 0.17 190), oklch(0.55 0.18 240))",
                  opacity: 0.25,
                }}
              />
              <div
                className="relative w-[60px] h-[60px] rounded-2xl flex items-center justify-center"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.62 0.17 190), oklch(0.52 0.18 220))",
                  boxShadow:
                    "0 0 24px oklch(0.62 0.17 190 / 0.5), inset 0 1px 0 oklch(1 0 0 / 0.2)",
                }}
              >
                <GraduationCap
                  className="w-7 h-7 text-white"
                  strokeWidth={1.8}
                />
              </div>
            </div>

            <div className="text-center">
              <h1 className="text-3xl font-extrabold font-display text-white leading-none tracking-tight">
                College ERP
              </h1>
              <p
                className="text-sm mt-2 font-medium tracking-wide"
                style={{ color: "oklch(0.72 0.18 200)" }}
              >
                Management Portal
              </p>
            </div>
          </div>

          {/* ── Divider ── */}
          <div
            className="h-px mb-7"
            style={{
              background:
                "linear-gradient(90deg, transparent, oklch(0.72 0.18 200 / 0.25), transparent)",
            }}
          />

          {/* ── Form ── */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email */}
            <div className="space-y-1.5">
              <Label
                className="text-[13px] font-medium"
                style={{ color: "oklch(0.8 0.01 250)" }}
              >
                Email address
              </Label>
              <div className="relative">
                <Mail
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4"
                  style={{ color: "oklch(0.72 0.18 200 / 0.7)" }}
                />
                <Input
                  type="email"
                  placeholder="you@college.edu"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="email"
                  className="pl-10 h-11 text-sm text-white placeholder:text-white/25 transition-all duration-200 glass-input"
                  style={{
                    background: "oklch(0.2 0.03 265 / 0.6)",
                    border: "1px solid oklch(0.35 0.04 265)",
                  }}
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <Label
                  className="text-[13px] font-medium"
                  style={{ color: "oklch(0.8 0.01 250)" }}
                >
                  Password
                </Label>
                <button
                  type="button"
                  className="text-xs font-medium transition-colors"
                  style={{ color: "oklch(0.72 0.18 200)" }}
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <Lock
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4"
                  style={{ color: "oklch(0.72 0.18 200 / 0.7)" }}
                />
                <Input
                  type={showPw ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="current-password"
                  className="pl-10 pr-11 h-11 text-sm text-white placeholder:text-white/25 transition-all duration-200 glass-input"
                  style={{
                    background: "oklch(0.2 0.03 265 / 0.6)",
                    border: "1px solid oklch(0.35 0.04 265)",
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPw((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 transition-colors"
                  style={{ color: "oklch(0.6 0.03 265)" }}
                  aria-label={showPw ? "Hide password" : "Show password"}
                >
                  {showPw ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {/* CTA */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full h-11 rounded-xl font-semibold text-sm text-white flex items-center justify-center gap-2
                  transition-all duration-200 active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed"
                style={{
                  background: isLoading
                    ? "oklch(0.52 0.15 200)"
                    : "linear-gradient(135deg, oklch(0.65 0.17 190), oklch(0.55 0.18 220))",
                  boxShadow: isLoading
                    ? "none"
                    : "0 0 20px oklch(0.62 0.17 200 / 0.4), inset 0 1px 0 oklch(1 0 0 / 0.15)",
                }}
              >
                {isLoading ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Signing in…
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    Sign In
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Footer link */}
          <p
            className="text-center text-sm mt-6"
            style={{ color: "oklch(0.55 0.02 265)" }}
          >
            Don&apos;t have an account?{" "}
            <button
              type="button"
              onClick={() => router.navigate({ to: "/register" })}
              className="font-semibold transition-colors"
              style={{ color: "oklch(0.72 0.18 200)" }}
            >
              Create one free
            </button>
          </p>
        </div>

        {/* Bottom caption */}
        <p
          className="text-center text-xs mt-5"
          style={{ color: "oklch(0.4 0.02 265)" }}
        >
          © {new Date().getFullYear()} College ERP · Secure Portal
        </p>
      </div>
    </div>
  );
}
