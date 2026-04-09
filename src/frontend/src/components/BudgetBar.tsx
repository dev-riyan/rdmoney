import { cn } from "@/lib/utils";
import type { ReactNode } from "react";
import { formatCurrency, getBudgetColor, getBudgetPercent } from "../lib/utils";

interface BudgetBarProps {
  label: string;
  spent: bigint;
  limit: bigint;
  currencySymbol?: string;
  className?: string;
  showIcon?: ReactNode;
}

const colorMap = {
  success: {
    bar: "bg-emerald-500",
    text: "text-emerald-400",
    bg: "bg-emerald-500/10",
  },
  warning: {
    bar: "bg-amber-400",
    text: "text-amber-400",
    bg: "bg-amber-400/10",
  },
  destructive: {
    bar: "bg-rose-500",
    text: "text-rose-400",
    bg: "bg-rose-500/10",
  },
};

export function BudgetBar({
  label,
  spent,
  limit,
  currencySymbol = "$",
  className,
  showIcon,
}: BudgetBarProps) {
  const percent = getBudgetPercent(spent, limit);
  const status = getBudgetColor(percent);
  const colors = colorMap[status];
  const remaining = limit - spent;
  const isOverBudget = spent > limit;

  return (
    <div className={cn("space-y-2", className)} data-ocid="budget-bar">
      {/* Header row */}
      <div className="flex items-center justify-between gap-2 min-w-0">
        <div className="flex items-center gap-2 min-w-0">
          {showIcon && (
            <span
              className={cn(
                "flex-shrink-0 flex items-center justify-center w-7 h-7 rounded-full text-sm",
                colors.bg,
              )}
            >
              {showIcon}
            </span>
          )}
          <span className="text-sm font-medium text-foreground truncate">
            {label}
          </span>
        </div>
        <span
          className={cn(
            "text-xs font-mono tabular-nums font-medium flex-shrink-0",
            colors.text,
          )}
        >
          {percent}%
        </span>
      </div>

      {/* Progress track — aria on container for screen readers */}
      <div
        className="relative h-2 rounded-full bg-muted overflow-hidden"
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`${label} budget ${percent}%`}
        tabIndex={0}
      >
        <div
          className={cn(
            "h-full rounded-full transition-all duration-500 ease-out",
            colors.bar,
          )}
          style={{ width: `${Math.min(percent, 100)}%` }}
        />
      </div>

      {/* Footer row */}
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span className="font-mono tabular-nums">
          {formatCurrency(spent, currencySymbol)} spent
        </span>
        <span className="font-mono tabular-nums">
          {isOverBudget ? (
            <span className="text-rose-400">
              {formatCurrency(spent - limit, currencySymbol)} over
            </span>
          ) : (
            <span>{formatCurrency(remaining, currencySymbol)} left</span>
          )}
          {" / "}
          <span className="text-foreground">
            {formatCurrency(limit, currencySymbol)}
          </span>
        </span>
      </div>
    </div>
  );
}
