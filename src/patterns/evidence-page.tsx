import * as React from "react";
import { cn } from "../lib/utils";
import { PageBody, PageHeader, PageShell } from "./page-shell";

/**
 * Evidence page — the pattern for "answer a question well enough to decide".
 *
 * The order is deliberate and is the whole point of the pattern: the question
 * and its timeframe, then the answer, then the proof, then the alternatives on
 * a common basis, then the exact numbers, then the assumptions.
 *
 * An executive reads the first two regions and stops. An auditor reads all of
 * them. Neither should have to hunt, and the audit path is never removed just
 * because most readers skip it.
 */
export function EvidencePage({
  question,
  timeframe,
  controls,
  answer,
  children,
  methodology,
  className,
}: {
  /** The reader's question, stated as the page title. */
  question: React.ReactNode;
  /** Period, scope, and source — what this page is measuring and over what. */
  timeframe: React.ReactNode;
  /** Period pickers, segment switches, comparison toggles. */
  controls?: React.ReactNode;
  /** The strongest supported answer, in one or two sentences. */
  answer: React.ReactNode;
  /** Supporting evidence: metrics, comparisons, drill-down, exact tables. */
  children: React.ReactNode;
  /** Assumptions, caveats, and sources. Available, never dominant. */
  methodology?: React.ReactNode;
  className?: string;
}) {
  return (
    <PageShell className={className}>
      <PageHeader title={question} description={timeframe} actions={controls} />
      <PageBody className="space-y-[var(--ds-space-6)]">
        <p className="max-w-[var(--ds-measure-prose)] text-base leading-relaxed text-[var(--ds-fg)]">
          {answer}
        </p>
        {children}
        {methodology && (
          <details className="group min-w-0 rounded-[var(--ds-radius-surface)] border border-[var(--ds-border)] bg-[var(--ds-surface)]">
            <summary className="cursor-pointer list-none p-[var(--ds-space-4)] text-sm font-medium marker:content-none">
              Assumptions, method, and sources
              <span className="ml-[var(--ds-space-2)] text-[var(--ds-muted)] group-open:hidden">
                Show
              </span>
              <span className="ml-[var(--ds-space-2)] hidden text-[var(--ds-muted)] group-open:inline">
                Hide
              </span>
            </summary>
            <div className="max-w-[var(--ds-measure-prose)] space-y-[var(--ds-space-3)] border-t border-[var(--ds-border)] p-[var(--ds-space-4)] text-sm text-[var(--ds-muted)]">
              {methodology}
            </div>
          </details>
        )}
      </PageBody>
    </PageShell>
  );
}

/** A titled band of evidence. Every band answers a new question. */
export function EvidenceSection({
  title,
  note,
  children,
  className,
  ...props
}: Omit<React.ComponentProps<"section">, "title"> & {
  title: React.ReactNode;
  /** Basis, unit, or caveat that makes this band readable on its own. */
  note?: React.ReactNode;
}) {
  const headingId = React.useId();
  return (
    <section aria-labelledby={headingId} className={cn("min-w-0", className)} {...props}>
      <div className="mb-[var(--ds-space-3)] flex flex-wrap items-baseline justify-between gap-[var(--ds-space-2)]">
        <h2 id={headingId} className="text-sm font-semibold tracking-tight">
          {title}
        </h2>
        {note && <p className="text-xs text-[var(--ds-muted)]">{note}</p>}
      </div>
      {children}
    </section>
  );
}
