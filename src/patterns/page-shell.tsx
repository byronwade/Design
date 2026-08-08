import * as React from "react";
import { cn } from "../lib/utils";

/**
 * Level 4 — shared page geometry.
 *
 * Patterns own page spacing and header composition so individual pages cannot
 * drift apart one margin at a time (D-002). A page supplies content to slots;
 * it does not restate the shell.
 */
export function PageShell({ className, ...props }: React.ComponentProps<"main">) {
  return (
    <main
      className={cn(
        "min-w-0 bg-[var(--ds-bg)] font-[family-name:var(--ds-font-sans)] text-[var(--ds-fg)]",
        className,
      )}
      {...props}
    />
  );
}

export function PageHeader({
  eyebrow,
  title,
  description,
  meta,
  actions,
  sticky = false,
  className,
}: {
  /** Parent context or breadcrumb trail. */
  eyebrow?: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Status, owner, identifiers — the facts needed to trust the page. */
  meta?: React.ReactNode;
  /** Primary action last, secondary actions before it. */
  actions?: React.ReactNode;
  sticky?: boolean;
  className?: string;
}) {
  return (
    <header
      className={cn(
        "flex min-w-0 flex-wrap items-start justify-between gap-[var(--ds-space-4)]",
        "px-[var(--ds-space-6)] py-[var(--ds-space-5)]",
        sticky &&
          "sticky top-0 z-[var(--ds-z-sticky)] border-b border-[var(--ds-border)] bg-[var(--ds-bg)]",
        className,
      )}
    >
      <div className="min-w-0">
        {eyebrow && (
          <div className="mb-1 text-sm text-[var(--ds-muted)]">{eyebrow}</div>
        )}
        <h1 className="text-xl font-semibold tracking-tight">{title}</h1>
        {description && (
          <p className="mt-1 max-w-[var(--ds-measure-prose)] text-sm text-[var(--ds-muted)]">
            {description}
          </p>
        )}
        {meta && (
          <div className="mt-[var(--ds-space-3)] flex flex-wrap items-center gap-[var(--ds-space-2)]">
            {meta}
          </div>
        )}
      </div>
      {actions && (
        <div className="flex shrink-0 flex-wrap items-center gap-[var(--ds-space-2)]">
          {actions}
        </div>
      )}
    </header>
  );
}

export function PageBody({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("min-w-0 px-[var(--ds-space-6)] pb-[var(--ds-space-8)]", className)}
      {...props}
    />
  );
}
