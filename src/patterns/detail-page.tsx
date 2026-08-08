import * as React from "react";
import { PageBody, PageHeader, PageShell } from "./page-shell";

/**
 * Record workspace — the pattern for "understand and work on one object".
 *
 * Identity, status, and the primary action stay at the top and stay put while
 * the selected record changes. The inspector holds context that supports the
 * work but is not the work; below the inspector's breakpoint it stacks after
 * the main column rather than competing with it.
 */
export function DetailPage({
  title,
  description,
  eyebrow,
  meta,
  actions,
  children,
  inspector,
  className,
}: {
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Where this record sits — parent object or list it came from. */
  eyebrow?: React.ReactNode;
  /** Status, owner, dates, identifiers. */
  meta?: React.ReactNode;
  actions?: React.ReactNode;
  children: React.ReactNode;
  /** Supporting context: related records, activity, properties. */
  inspector?: React.ReactNode;
  className?: string;
}) {
  return (
    <PageShell className={className}>
      <PageHeader
        title={title}
        description={description}
        eyebrow={eyebrow}
        meta={meta}
        actions={actions}
      />
      <PageBody className="grid gap-[var(--ds-space-6)] xl:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="min-w-0">{children}</div>
        {inspector && <aside className="min-w-0 space-y-[var(--ds-space-4)]">{inspector}</aside>}
      </PageBody>
    </PageShell>
  );
}
