import { TrendingDown, TrendingUp } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const variantConfig = {
  blue: {
    grad: "grad-blue",
    glow: "oklch(0.55 0.18 240 / 0.25)",
    text: "oklch(0.72 0.16 220)",
  },
  teal: {
    grad: "grad-teal",
    glow: "oklch(0.6 0.17 190 / 0.25)",
    text: "oklch(0.72 0.18 200)",
  },
  purple: {
    grad: "grad-purple",
    glow: "oklch(0.55 0.2 295 / 0.25)",
    text: "oklch(0.72 0.18 290)",
  },
  green: {
    grad: "grad-green",
    glow: "oklch(0.62 0.18 155 / 0.25)",
    text: "oklch(0.65 0.18 150)",
  },
  orange: {
    grad: "grad-orange",
    glow: "oklch(0.72 0.18 50 / 0.25)",
    text: "oklch(0.72 0.18 55)",
  },
};

function useCountUp(target, duration = 1200) {
  const [display, setDisplay] = useState("0");
  const rafRef = useRef(null);

  useEffect(() => {
    // Parse: strip commas, handle decimals and % suffix
    const raw = String(target).replace(/,/g, "");
    const numeric = Number.parseFloat(raw);
    if (Number.isNaN(numeric)) {
      setDisplay(target);
      return;
    }

    const hasDecimal = raw.includes(".");
    const decimals = hasDecimal ? (raw.split(".")[1] || "").length : 0;
    const start = performance.now();

    function tick(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // ease-out cubic
      const eased = 1 - (1 - progress) ** 3;
      const current = eased * numeric;
      const formatted = hasDecimal
        ? current.toFixed(decimals)
        : Math.round(current).toLocaleString("en-IN");
      setDisplay(formatted);
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick);
      }
    }

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [target, duration]);

  return display;
}

export function StatCard({
  icon: Icon,
  label,
  value,
  trend,
  trendUp = true,
  variant = "teal",
  suffix = "",
}) {
  const cfg = variantConfig[variant] || variantConfig.teal;
  const animated = useCountUp(value);

  return (
    <div
      className="relative overflow-hidden rounded-2xl bg-card border border-border
        hover:border-primary/30 transition-all duration-300 hover:-translate-y-1 group"
      style={{
        boxShadow: `0 4px 24px -6px rgba(0,0,0,0.3), 0 0 0 0 ${cfg.glow}`,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = `0 8px 32px -6px rgba(0,0,0,0.4), 0 0 20px -4px ${cfg.glow}`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = `0 4px 24px -6px rgba(0,0,0,0.3), 0 0 0 0 ${cfg.glow}`;
      }}
    >
      {/* Ambient glow blob behind icon */}
      <div
        className="absolute -top-6 -right-6 w-28 h-28 rounded-full opacity-20 blur-2xl transition-opacity duration-300 group-hover:opacity-35"
        style={{ background: cfg.glow.replace("0.25)", "0.8)") }}
      />

      <div className="relative p-5">
        {/* Top row: label + icon */}
        <div className="flex items-start justify-between mb-3">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground/80 leading-none pt-0.5">
            {label}
          </p>
          <div
            className={`p-2.5 rounded-xl ${cfg.grad} shadow-glow-sm flex-shrink-0
              transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}
          >
            <Icon className="w-4 h-4 text-white" />
          </div>
        </div>

        {/* Big number */}
        <div className="flex items-end gap-1 mb-3">
          <span
            className="text-4xl font-extrabold font-display leading-none tabular-nums"
            style={{ color: cfg.text }}
          >
            {animated}
          </span>
          {suffix && (
            <span className="text-xl font-bold text-muted-foreground mb-0.5">
              {suffix}
            </span>
          )}
        </div>

        {/* Divider */}
        <div className="h-px bg-border mb-3" />

        {/* Trend */}
        {trend ? (
          <div className="flex items-center gap-1.5">
            <span
              className={`inline-flex items-center gap-1 text-xs font-semibold px-1.5 py-0.5 rounded-md
                ${
                  trendUp
                    ? "bg-green-500/10 text-green-500"
                    : "bg-red-500/10 text-red-500"
                }`}
            >
              {trendUp ? (
                <TrendingUp className="w-3 h-3" />
              ) : (
                <TrendingDown className="w-3 h-3" />
              )}
              {trend}
            </span>
            <span className="text-xs text-muted-foreground">vs last month</span>
          </div>
        ) : (
          <div className="h-5" />
        )}
      </div>
    </div>
  );
}
