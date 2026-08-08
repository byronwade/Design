import * as React from "react";
import { cn } from "../../lib/utils";

/**
 * Loading placeholder. Use it to hold the shape of content that is about to
 * arrive so layout does not jump; do not use it as a decorative shimmer.
 * The surrounding region owns the `aria-busy` announcement.
 */
export function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      aria-hidden
      className={cn(
        "ds-skeleton-motion rounded-[var(--ds-radius-control)] bg-[var(--ds-surface-subtle)]",
        className,
      )}
      {...props}
    />
  );
}
