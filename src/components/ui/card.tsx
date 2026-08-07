import * as React from "react";
import { cn } from "../../lib/utils";

/**
 * A bounded surface. Justified only when containment communicates independent
 * state, selection, interaction, or grouping — not as default section wrapper.
 * Persistent structure stays planar, so the default card is bordered, not raised.
 */
export function Card({ className, ...props }: React.ComponentProps<"section">) {
  return (
    <section
      className={cn(
        "min-w-0 rounded-[var(--ds-radius-surface)] border border-[var(--ds-border)] bg-[var(--ds-surface)]",
        className,
      )}
      {...props}
    />
  );
}

export function CardHeader({ className, ...props }: React.ComponentProps<"header">) {
  return (
    <header
      className={cn(
        "flex min-w-0 items-start justify-between gap-[var(--ds-space-4)] p-[var(--ds-space-4)] pb-[var(--ds-space-2)]",
        className,
      )}
      {...props}
    />
  );
}

export function CardTitle({ className, ...props }: React.ComponentProps<"h2">) {
  return (
    <h2
      className={cn("text-sm font-semibold tracking-tight text-[var(--ds-fg)]", className)}
      {...props}
    />
  );
}

export function CardDescription({ className, ...props }: React.ComponentProps<"p">) {
  return <p className={cn("mt-1 text-sm text-[var(--ds-muted)]", className)} {...props} />;
}

export function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("min-w-0 p-[var(--ds-space-4)] pt-[var(--ds-space-2)]", className)}
      {...props}
    />
  );
}

export function CardFooter({ className, ...props }: React.ComponentProps<"footer">) {
  return (
    <footer
      className={cn(
        "flex flex-wrap items-center justify-end gap-[var(--ds-space-2)] border-t border-[var(--ds-border)] p-[var(--ds-space-3)]",
        className,
      )}
      {...props}
    />
  );
}
