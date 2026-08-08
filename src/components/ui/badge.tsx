import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";

const badgeVariants = cva(
  cn(
    "inline-flex shrink-0 items-center gap-[var(--ds-space-1)] whitespace-nowrap",
    "rounded-[var(--ds-radius-pill)] border px-2 py-0.5 text-xs font-medium",
    "[&_svg]:size-3 [&_svg]:shrink-0",
  ),
  {
    variants: {
      // Tones carry a tinted border rather than a transparent one so the badge
      // keeps its shape on a tinted background. A danger badge on a selected
      // row is the case that fails: selection tint and status tint sit at
      // almost the same lightness, and without the border the pill dissolves
      // into the row and the status reads as loose red text.
      tone: {
        neutral:
          "border-[var(--ds-border)] bg-[var(--ds-surface-subtle)] text-[var(--ds-muted)]",
        accent:
          "border-[var(--ds-accent)]/25 bg-[var(--ds-accent-surface)] text-[var(--ds-accent)]",
        success:
          "border-[var(--ds-success)]/25 bg-[var(--ds-success-surface)] text-[var(--ds-success)]",
        warning:
          "border-[var(--ds-warning)]/30 bg-[var(--ds-warning-surface)] text-[var(--ds-warning)]",
        danger:
          "border-[var(--ds-danger)]/25 bg-[var(--ds-danger-surface)] text-[var(--ds-danger)]",
      },
    },
    defaultVariants: { tone: "neutral" },
  },
);

export interface BadgeProps
  extends React.ComponentProps<"span">,
    VariantProps<typeof badgeVariants> {}

/**
 * Compact state marker. The label always carries the meaning; tone only
 * reinforces it, so status is never communicated by color alone.
 */
export function Badge({ className, tone, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ tone }), className)} {...props} />;
}

export { badgeVariants };
