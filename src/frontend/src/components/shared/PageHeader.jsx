import { Button } from "@/components/ui/button";

export function PageHeader({
  icon: Icon,
  title,
  description,
  actionLabel,
  onAction,
  variant = "teal",
}) {
  const gradClasses = {
    blue: "grad-blue",
    teal: "grad-teal",
    purple: "grad-purple",
    green: "grad-green",
    orange: "grad-orange",
  };
  const gradClass = gradClasses[variant] || "grad-teal";

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
      <div className="flex items-center gap-4">
        {Icon && (
          <div className={`p-3 rounded-xl ${gradClass} shadow-glow-sm`}>
            <Icon className="w-6 h-6 text-white" />
          </div>
        )}
        <div>
          <h1 className="text-2xl font-bold font-display text-foreground leading-tight">
            {title}
          </h1>
          {description && (
            <p className="text-sm text-muted-foreground mt-0.5">
              {description}
            </p>
          )}
        </div>
      </div>

      {actionLabel && (
        <Button
          onClick={onAction}
          className="grad-teal border-0 text-white hover:opacity-90 shadow-glow-sm font-medium"
        >
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
