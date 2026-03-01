import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useRouter } from "@tanstack/react-router";
import {
  ArrowRight,
  Check,
  Eye,
  EyeOff,
  GraduationCap,
  Lock,
  Mail,
  User,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { createActorWithConfig } from "../config";

function Particles() {
  const items = [
    {
      id: "rp1",
      size: 90,
      top: "8%",
      left: "6%",
      delay: "0.5s",
      dur: "7s",
      op: 0.07,
      isB: false,
      isTeal: false,
    },
    {
      id: "rp2",
      size: 60,
      top: "65%",
      left: "9%",
      delay: "2s",
      dur: "8.5s",
      op: 0.05,
      isB: true,
      isTeal: true,
    },
    {
      id: "rp3",
      size: 110,
      top: "15%",
      right: "8%",
      delay: "1s",
      dur: "6.5s",
      op: 0.08,
      isB: false,
      isTeal: false,
    },
    {
      id: "rp4",
      size: 50,
      top: "78%",
      right: "7%",
      delay: "3s",
      dur: "9s",
      op: 0.06,
      isB: true,
      isTeal: true,
    },
    {
      id: "rp5",
      size: 35,
      top: "42%",
      left: "16%",
      delay: "0s",
      dur: "5.5s",
      op: 0.09,
      isB: false,
      isTeal: false,
    },
    {
      id: "rp6",
      size: 75,
      top: "52%",
      right: "20%",
      delay: "2.5s",
      dur: "7s",
      op: 0.05,
      isB: true,
      isTeal: false,
    },
  ];
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {items.map((p) => (
        <div
          key={p.id}
          className={p.isB ? "animate-float-b" : "animate-float"}
          style={{
            position: "absolute",
            width: p.size,
            height: p.size,
            top: p.top,
            left: p.left,
            right: p.right,
            animationDelay: p.delay,
            animationDuration: p.dur,
            borderRadius: "50%",
            background: p.isTeal
              ? `radial-gradient(circle, oklch(0.72 0.18 200 / ${p.op * 1.5}), transparent 70%)`
              : `radial-gradient(circle, oklch(0.55 0.18 240 / ${p.op}), transparent 70%)`,
          }}
        />
      ))}
    </div>
  );
}

function generateId() {
  return `aaaaa-${Math.random().toString(36).slice(2, 7)}-${Math.random().toString(36).slice(2, 7)}`;
}

export function RegisterPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
    role: "Student",
  });
  const [showPw, setShowPw] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  async function handleSubmit(e) {
    e.preventDefault();
    if (form.password !== form.confirm) {
      toast.error("Passwords do not match");
      return;
    }
    setIsLoading(true);
    try {
      const actor = await createActorWithConfig();
      await actor.register(
        generateId(),
        form.name,
        form.email,
        form.password,
        form.role,
      );
      toast.success("Account created! Please sign in.");
      router.navigate({ to: "/login" });
    } catch (err) {
      toast.error(err?.message || "Registration failed");
    } finally {
      setIsLoading(false);
    }
  }

  const inputCls =
    "bg-white/10 border-white/20 text-white placeholder:text-white/30 focus:border-primary focus:ring-primary/30 focus:bg-white/15 transition-all";

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden py-8">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('/assets/generated/login-bg.dim_1920x1080.jpg')",
        }}
      />
      <div className="absolute inset-0 bg-black/60" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.11 0.04 265 / 0.8) 0%, oklch(0.08 0.03 200 / 0.6) 100%)",
        }}
      />

      <Particles />

      <div className="relative z-10 w-full max-w-md mx-4 animate-slide-up">
        <div className="glass-card rounded-2xl p-8 shadow-2xl">
          <div className="flex flex-col items-center mb-7">
            <div className="relative mb-4">
              <div className="animate-pulse-ring absolute inset-0 rounded-full grad-teal opacity-30" />
              <div className="relative w-14 h-14 grad-teal rounded-2xl flex items-center justify-center shadow-glow">
                <GraduationCap className="w-7 h-7 text-white" />
              </div>
            </div>
            <h1 className="text-2xl font-bold font-display text-white">
              Create Account
            </h1>
            <p className="text-sm text-white/60 mt-1">
              Join the College ERP system
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label className="text-white/80 text-sm">Full Name</Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                <Input
                  type="text"
                  placeholder="Dr. Jane Smith"
                  value={form.name}
                  onChange={set("name")}
                  required
                  autoComplete="name"
                  className={`pl-10 ${inputCls}`}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label className="text-white/80 text-sm">Email address</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                <Input
                  type="email"
                  placeholder="you@college.edu"
                  value={form.email}
                  onChange={set("email")}
                  required
                  autoComplete="email"
                  className={`pl-10 ${inputCls}`}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label className="text-white/80 text-sm">Role</Label>
              <Select
                value={form.role}
                onValueChange={(v) => setForm((f) => ({ ...f, role: v }))}
              >
                <SelectTrigger className={inputCls}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Student">Student</SelectItem>
                  <SelectItem value="Faculty">Faculty</SelectItem>
                  <SelectItem value="Admin">Admin</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label className="text-white/80 text-sm">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                <Input
                  type={showPw ? "text" : "password"}
                  placeholder="Minimum 8 characters"
                  value={form.password}
                  onChange={set("password")}
                  required
                  autoComplete="new-password"
                  className={`pl-10 pr-10 ${inputCls}`}
                />
                <button
                  type="button"
                  onClick={() => setShowPw((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white/70 transition-colors"
                  aria-label="Toggle password visibility"
                >
                  {showPw ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            <div className="space-y-1.5">
              <Label className="text-white/80 text-sm">Confirm Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                <Input
                  type="password"
                  placeholder="Repeat password"
                  value={form.confirm}
                  onChange={set("confirm")}
                  required
                  autoComplete="new-password"
                  className={`pl-10 ${inputCls}`}
                />
                {form.confirm && form.password === form.confirm && (
                  <Check className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-green-400" />
                )}
              </div>
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full grad-teal border-0 text-white font-semibold h-11 shadow-glow hover:opacity-90 transition-opacity mt-2"
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Creating account…
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  Create Account
                  <ArrowRight className="w-4 h-4" />
                </span>
              )}
            </Button>
          </form>

          <p className="text-center text-sm text-white/50 mt-5">
            Already have an account?{" "}
            <button
              type="button"
              onClick={() => router.navigate({ to: "/login" })}
              className="text-primary hover:text-primary/80 font-semibold transition-colors"
            >
              Sign in
            </button>
          </p>
        </div>
        <p className="text-center text-xs text-white/30 mt-4">
          © {new Date().getFullYear()} College ERP Management System
        </p>
      </div>
    </div>
  );
}
