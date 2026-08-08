import * as React from "react";
import { ArrowDownRight, ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "../lib/utils";

/**
 * One number with the context that makes it readable.
 *
 * Every metric states its period, because a number without a basis is not
 * evidence. Direction is carried by an arrow and a sign as well as color, and
 * `intent` says whether that direction is good or bad — revenue up and churn
 * up are not the same event.
 */
export function Metric({
  className,
  label,
  value,
  period,
  change,
  intent = "neutral",
  footnote,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  label: React.ReactNode;
  value: React.ReactNode;
  /** Required basis, e.g. "Last 30 days" or "As of 2 Aug". */
  period: React.ReactNode;
  /** Signed change against the comparison period, e.g. "+12.4%". */
  change?: { direction: "up" | "down" | "flat"; label: string };
  /** Whether the change direction is good, bad, or neither for this metric. */
  intent?: "positive" | "negative" | "neutral";
  footnote?: React.ReactNode;
}) {
  const Arrow =
    change?.direction === "up"
      ? ArrowUpRight
      : change?.direction === "down"
        ? ArrowDownRight
        : ArrowRight;

  const intentClass =
    intent === "positive"
      ? "text-[var(--ds-success)]"
      : intent === "negative"
        ? "text-[var(--ds-danger)]"
        : "text-[var(--ds-muted)]";

  return (
    <div className={cn("min-w-0", className)} {...props}>
      <p className="text-sm text-[var(--ds-muted)]">{label}</p>
      <div className="mt-1 flex items-baseline gap-[var(--ds-space-2)]">
        <span className="text-2xl font-semibold tracking-tight tabular-nums">{value}</span>
        {change && (
          <span className={cn("inline-flex items-center gap-0.5 text-sm tabular-nums", intentClass)}>
            <Arrow aria-hidden className="size-3.5" />
            {change.label}
          </span>
        )}
      </div>
      <p className="mt-1 text-xs text-[var(--ds-muted)]">{period}</p>
      {footnote && <p className="mt-2 text-xs text-[var(--ds-muted)]">{footnote}</p>}
    </div>
  );
}
