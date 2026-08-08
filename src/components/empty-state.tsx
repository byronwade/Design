import * as React from "react";
import { cn } from "../lib/utils";

/**
 * Explains why a region is empty and what the user can do next.
 *
 * The three reasons are different situations and must not be collapsed:
 * - `first-run` — nothing exists yet; teach and offer the create action.
 * - `no-results` — filters or search excluded everything; offer to clear them.
 * - `no-access` — records exist but this user cannot see them; say who to ask.
 *
 * An empty region with no explanation reads as a broken page, so the reason
 * is required rather than optional (D-009).
 */
export function EmptyState({
  className,
  reason,
  icon,
  title,
  description,
  action,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & {
  reason: "first-run" | "no-results" | "no-access";
  icon?: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  action?: React.ReactNode;
}) {
  return (
    <div
      data-reason={reason}
      className={cn(
        "flex min-w-0 flex-col items-center justify-center gap-[var(--ds-space-3)]",
        "px-[var(--ds-space-6)] py-[var(--ds-space-12)] text-center",
        className,
      )}
      {...props}
    >
      {icon && (
        <div
          aria-hidden
          className="flex size-10 items-center justify-center rounded-[var(--ds-radius-surface)] bg-[var(--ds-surface-subtle)] text-[var(--ds-muted)] [&_svg]:size-5"
        >
          {icon}
        </div>
      )}
      <div className="max-w-[var(--ds-measure-prose)] space-y-1">
        <p className="text-sm font-medium text-[var(--ds-fg)]">{title}</p>
        {description && <p className="text-sm text-[var(--ds-muted)]">{description}</p>}
      </div>
      {action && <div className="flex items-center gap-[var(--ds-space-2)]">{action}</div>}
    </div>
  );
}
