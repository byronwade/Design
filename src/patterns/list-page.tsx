import * as React from "react";
import { cn } from "../lib/utils";
import { PageBody, PageHeader, PageShell } from "./page-shell";

/**
 * Resource index — the pattern for "find and act on records".
 *
 * The work surface dominates. Search, filters, and view controls sit in one
 * command region above it; summary numbers, if any, stay subordinate to the
 * list. Selection state gets its own bar so bulk actions never hide inside a
 * row hover (D-008).
 */
export function ListPage({
  title,
  description,
  eyebrow,
  actions,
  command,
  summary,
  selection,
  footer,
  children,
  className,
}: {
  title: React.ReactNode;
  description?: React.ReactNode;
  eyebrow?: React.ReactNode;
  actions?: React.ReactNode;
  /** Search, filters, and view switches. */
  command?: React.ReactNode;
  /** Subordinate context above the work surface. Never the main event. */
  summary?: React.ReactNode;
  /** Bulk action bar, rendered only while rows are selected. */
  selection?: React.ReactNode;
  /** Pagination, counts, or export affordances. */
  footer?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <PageShell className={className}>
      <PageHeader title={title} description={description} eyebrow={eyebrow} actions={actions} />
      <PageBody>
        {summary && <div className="mb-[var(--ds-space-4)] min-w-0">{summary}</div>}
        {command && (
          <div className="mb-[var(--ds-space-3)] flex flex-wrap items-center gap-[var(--ds-space-2)]">
            {command}
          </div>
        )}
        {selection && (
          <div
            className={cn(
              "mb-[var(--ds-space-2)] flex flex-wrap items-center gap-[var(--ds-space-3)]",
              "rounded-[var(--ds-radius-control)] border border-[var(--ds-accent)]",
              "bg-[var(--ds-accent-surface)] px-[var(--ds-space-3)] py-[var(--ds-space-2)] text-sm",
            )}
          >
            {selection}
          </div>
        )}
        {/* `relative` so absolutely positioned descendants are clipped here
            rather than resolving against the viewport (see `Table`). */}
        <div className="relative min-w-0 overflow-hidden rounded-[var(--ds-radius-surface)] border border-[var(--ds-border)] bg-[var(--ds-surface)]">
          {children}
        </div>
        {footer && (
          <div className="mt-[var(--ds-space-3)] flex flex-wrap items-center justify-between gap-[var(--ds-space-3)] text-sm text-[var(--ds-muted)]">
            {footer}
          </div>
        )}
      </PageBody>
    </PageShell>
  );
}
