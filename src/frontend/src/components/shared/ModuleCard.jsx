import { useRouter } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

const variantConfig = {
  blue: {
    grad: "grad-blue",
    glow: "oklch(0.55 0.18 240 / 0.3)",
    border: "oklch(0.55 0.18 240 / 0.4)",
  },
  teal: {
    grad: "grad-teal",
    glow: "oklch(0.62 0.17 190 / 0.3)",
    border: "oklch(0.62 0.17 190 / 0.4)",
  },
  purple: {
    grad: "grad-purple",
    glow: "oklch(0.55 0.2 295 / 0.3)",
    border: "oklch(0.55 0.2 295 / 0.4)",
  },
  green: {
    grad: "grad-green",
    glow: "oklch(0.62 0.18 155 / 0.3)",
    border: "oklch(0.62 0.18 155 / 0.4)",
  },
  orange: {
    grad: "grad-orange",
    glow: "oklch(0.72 0.18 50 / 0.3)",
    border: "oklch(0.72 0.18 50 / 0.4)",
  },
};

export function ModuleCard({
  icon: Icon,
  name,
  description,
  path,
  variant = "teal",
  index = 0,
}) {
  const router = useRouter();
  const cfg = variantConfig[variant] || variantConfig.teal;

  return (
    <button
      type="button"
      onClick={() => router.navigate({ to: path })}
      className="group relative w-full text-left rounded-xl bg-card border border-border p-5
        transition-all duration-250 cursor-pointer
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring
        animate-fade-in"
      style={{
        animationDelay: `${index * 60}ms`,
        animationFillMode: "both",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-4px) scale(1.01)";
        e.currentTarget.style.borderColor = cfg.border;
        e.currentTarget.style.boxShadow = `0 12px 32px -8px rgba(0,0,0,0.35), 0 0 0 1px ${cfg.border}, 0 0 20px -4px ${cfg.glow}`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "";
        e.currentTarget.style.borderColor = "";
        e.currentTarget.style.boxShadow = "";
      }}
    >
      {/* Hover ambient glow blob */}
      <div
        className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{
          background: `radial-gradient(circle at 20% 20%, ${cfg.glow.replace("0.3)", "0.08)")}, transparent 70%)`,
        }}
      />

      {/* Icon */}
      <div
        className={`relative inline-flex p-2.5 rounded-xl ${cfg.grad} mb-4 shadow-glow-sm
        transition-transform duration-300 group-hover:scale-110 group-hover:rotate-[-4deg]`}
      >
        <Icon className="w-[18px] h-[18px] text-white" />
      </div>

      {/* Content */}
      <div className="relative">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="font-semibold text-foreground text-sm leading-tight">
            {name}
          </h3>
          <ArrowUpRight
            className="w-3.5 h-3.5 text-muted-foreground/40 flex-shrink-0 mt-0.5
              group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5
              transition-all duration-200"
          />
        </div>
        <p className="text-[11px] text-muted-foreground leading-relaxed">
          {description}
        </p>
      </div>
    </button>
  );
}
