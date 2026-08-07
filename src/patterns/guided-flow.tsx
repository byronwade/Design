import * as React from "react";
import { Check } from "lucide-react";
import { cn } from "../lib/utils";

/**
 * Guided flow — the pattern for "one job at a time, on a phone, possibly
 * interrupted".
 *
 * One step owns the viewport. Progress is explicit and states how many steps
 * remain. Targets are comfortable rather than compact. The primary action sits
 * in a footer that stays reachable with a thumb, and Back is always present
 * so a mistake costs one tap, not a restart.
 *
 * If the user genuinely needs to see all steps at once and jump between them,
 * this is not a guided flow — it is a form or a settings workbench.
 */
export function GuidedFlow({
  title,
  description,
  step,
  totalSteps,
  stepLabels,
  children,
  primaryAction,
  secondaryAction,
  className,
}: {
  title: React.ReactNode;
  description?: React.ReactNode;
  /** 1-based index of the current step. */
  step: number;
  totalSteps: number;
  /** Short names for each step, used by the progress list. */
  stepLabels?: string[];
  children: React.ReactNode;
  /** Concrete verb: "Confirm address", not "Continue". */
  primaryAction: React.ReactNode;
  /** Back, skip, or save-for-later. Never hidden. */
  secondaryAction?: React.ReactNode;
  className?: string;
}) {
  return (
    <main
      className={cn(
        "flex min-h-dvh min-w-0 flex-col bg-[var(--ds-bg)] font-[family-name:var(--ds-font-sans)] text-[var(--ds-fg)]",
        className,
      )}
    >
      <div className="mx-auto flex w-full max-w-[var(--ds-measure-form)] flex-1 flex-col px-[var(--ds-space-4)] py-[var(--ds-space-6)]">
        <GuidedProgress step={step} totalSteps={totalSteps} stepLabels={stepLabels} />
        <header className="mt-[var(--ds-space-6)]">
          <h1 className="text-xl font-semibold tracking-tight">{title}</h1>
          {description && (
            <p className="mt-2 text-sm leading-relaxed text-[var(--ds-muted)]">{description}</p>
          )}
        </header>
        <div className="mt-[var(--ds-space-6)] min-w-0 flex-1 space-y-[var(--ds-space-4)]">
          {children}
        </div>
      </div>
      <footer className="sticky bottom-0 z-[var(--ds-z-sticky)] border-t border-[var(--ds-border)] bg-[var(--ds-surface)]">
        <div className="mx-auto flex w-full max-w-[var(--ds-measure-form)] items-center justify-between gap-[var(--ds-space-3)] px-[var(--ds-space-4)] py-[var(--ds-space-3)]">
          <div className="min-w-0">{secondaryAction}</div>
          <div className="shrink-0">{primaryAction}</div>
        </div>
      </footer>
    </main>
  );
}

/**
 * Progress that says where the user is and how much is left. Announced as a
 * list rather than decorative dots, and the text summary is the source of
 * truth for assistive technology.
 */
export function GuidedProgress({
  step,
  totalSteps,
  stepLabels,
}: {
  step: number;
  totalSteps: number;
  stepLabels?: string[];
}) {
  const currentLabel = stepLabels?.[step - 1];
  return (
    <div className="min-w-0">
      <p className="text-sm text-[var(--ds-muted)]">
        Step {step} of {totalSteps}
        {currentLabel && <span className="text-[var(--ds-fg)]"> · {currentLabel}</span>}
      </p>
      <ol
        aria-hidden
        className="mt-[var(--ds-space-2)] flex items-center gap-[var(--ds-space-1)]"
      >
        {Array.from({ length: totalSteps }, (_, index) => {
          const position = index + 1;
          const complete = position < step;
          const current = position === step;
          return (
            <li
              key={position}
              className={cn(
                "h-1 flex-1 rounded-[var(--ds-radius-pill)]",
                complete || current ? "bg-[var(--ds-accent)]" : "bg-[var(--ds-border)]",
              )}
            />
          );
        })}
      </ol>
    </div>
  );
}

/**
 * A completed-step confirmation inside a flow. Success is stated in words and
 * marked with an icon, never by color alone.
 */
export function GuidedStepComplete({
  title,
  children,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & { title: React.ReactNode }) {
  return (
    <div
      className={cn(
        "flex items-start gap-[var(--ds-space-3)] rounded-[var(--ds-radius-surface)]",
        "border border-[var(--ds-success)]/30 bg-[var(--ds-success-surface)] p-[var(--ds-space-3)]",
        className,
      )}
      {...props}
    >
      <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-[var(--ds-success)]" />
      <div className="min-w-0 text-sm">
        <p className="font-medium">{title}</p>
        {children && <div className="mt-1 text-[var(--ds-muted)]">{children}</div>}
      </div>
    </div>
  );
}
