import * as React from "react";
import { cn } from "../lib/utils";

export interface ComparisonItem {
  key: string;
  label: React.ReactNode;
  /** The raw quantity. The scale is derived from these, never passed in. */
  amount: number;
  /** The formatted quantity, with its unit. */
  value: React.ReactNode;
  /** Change against the comparison period, already formatted and signed. */
  delta?: { label: string; intent: "positive" | "negative" | "neutral" };
}

/**
 * A few quantities compared on one baseline.
 *
 * The component computes the scale from the amounts rather than accepting
 * widths, because a shared baseline is the entire claim a bar chart makes and
 * it is trivially broken by normalizing each row against itself. Taking
 * `amount` and deriving the maximum internally makes the correct version the
 * only version available.
 *
 * Bars are `aria-hidden` and every figure appears as text beside its label, so
 * the comparison is readable without seeing the bars at all. For four or five
 * quantities this is the whole chart; reach for a charting library when the
 * question is about distribution or change over time, not rank.
 *
 * `intent` is separate from the sign of the change, because a number going up
 * is not the same as a number improving.
 */
export function ComparisonScale({
  items,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & { items: ComparisonItem[] }) {
  const max = Math.max(...items.map((item) => item.amount), 0);

  return (
    <div className={cn("space-y-[var(--ds-space-4)]", className)} {...props}>
      {items.map((item) => (
        <div key={item.key} className="min-w-0">
          <div className="flex items-baseline justify-between gap-[var(--ds-space-3)] text-sm">
            <span className="min-w-0 truncate">{item.label}</span>
            <span className="shrink-0 tabular-nums">
              {item.value}
              {item.delta && (
                <span
                  className={cn(
                    "ml-[var(--ds-space-2)]",
                    item.delta.intent === "positive" && "text-[var(--ds-success)]",
                    item.delta.intent === "negative" && "text-[var(--ds-danger)]",
                    item.delta.intent === "neutral" && "text-[var(--ds-muted)]",
                  )}
                >
                  {item.delta.label}
                </span>
              )}
            </span>
          </div>
          <div
            aria-hidden
            className="mt-[var(--ds-space-2)] h-2 w-full rounded-[var(--ds-radius-pill)] bg-[var(--ds-surface-subtle)]"
          >
            <div
              className="h-2 rounded-[var(--ds-radius-pill)] bg-[var(--ds-accent)]"
              style={{ width: max > 0 ? `${(item.amount / max) * 100}%` : "0%" } /* ds-allow(UI001-inline-style): bar length is the data being displayed, not a design decision */}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
