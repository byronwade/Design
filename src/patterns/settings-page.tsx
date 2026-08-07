import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "../lib/utils";
import { PageBody, PageHeader, PageShell } from "./page-shell";

/**
 * Settings workbench — the pattern for "change how this thing behaves".
 *
 * Local navigation on the left, focused sections on the right. Each section
 * is a small, complete job with its own explanation and its own save, rather
 * than one giant form with a single distant submit button.
 *
 * Forms use a constrained measure even though the surface is a workbench:
 * reading and typing want a short line, only comparison wants width.
 */
export function SettingsPage({
  title,
  description,
  nav,
  children,
  className,
}: {
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Section navigation. Sections remain reachable without it on narrow viewports. */
  nav?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <PageShell className={className}>
      <PageHeader title={title} description={description} />
      <PageBody className="grid gap-[var(--ds-space-8)] lg:grid-cols-[12rem_minmax(0,1fr)]">
        {nav && (
          <nav aria-label="Settings sections" className="min-w-0">
            <ul className="flex gap-[var(--ds-space-1)] overflow-x-auto lg:sticky lg:top-[var(--ds-space-6)] lg:flex-col lg:overflow-visible">
              {nav}
            </ul>
          </nav>
        )}
        <div className="min-w-0 max-w-[calc(var(--ds-measure-form)*1.6)] space-y-[var(--ds-space-8)]">
          {children}
        </div>
      </PageBody>
    </PageShell>
  );
}

export function SettingsNavItem({
  active,
  className,
  ...props
}: React.ComponentProps<"a"> & { active?: boolean }) {
  return (
    <li>
      <a
        aria-current={active ? "page" : undefined}
        className={cn(
          "block whitespace-nowrap rounded-[var(--ds-radius-control)] px-[var(--ds-space-3)] py-[var(--ds-space-2)] text-sm",
          "text-[var(--ds-muted)] transition-colors duration-[var(--ds-motion-fast)] ease-[var(--ds-ease-out)]",
          "hover:bg-[var(--ds-surface-subtle)] hover:text-[var(--ds-fg)]",
          "aria-[current=page]:bg-[var(--ds-surface-subtle)] aria-[current=page]:font-medium aria-[current=page]:text-[var(--ds-fg)]",
          className,
        )}
        {...props}
      />
    </li>
  );
}

/**
 * One coherent group of settings. `tone="danger"` marks a section whose
 * actions are destructive so it reads as separated, not decorated.
 */
export function SettingsSection({
  title,
  description,
  footer,
  tone = "default",
  children,
  className,
  ...props
}: Omit<React.ComponentProps<"section">, "title"> & {
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Save, test, or disconnect actions for this section only. */
  footer?: React.ReactNode;
  tone?: "default" | "danger";
}) {
  const headingId = React.useId();
  return (
    <section
      aria-labelledby={headingId}
      className={cn(
        "min-w-0 rounded-[var(--ds-radius-surface)] border bg-[var(--ds-surface)]",
        tone === "danger" ? "border-[var(--ds-danger)]/40" : "border-[var(--ds-border)]",
        className,
      )}
      {...props}
    >
      <div className="border-b border-[var(--ds-border)] p-[var(--ds-space-4)]">
        <h2
          id={headingId}
          className={cn(
            "text-sm font-semibold tracking-tight",
            tone === "danger" && "text-[var(--ds-danger)]",
          )}
        >
          {title}
        </h2>
        {description && (
          <p className="mt-1 max-w-[var(--ds-measure-prose)] text-sm text-[var(--ds-muted)]">
            {description}
          </p>
        )}
      </div>
      <div className="min-w-0 space-y-[var(--ds-space-4)] p-[var(--ds-space-4)]">{children}</div>
      {footer && (
        <div className="flex flex-wrap items-center justify-between gap-[var(--ds-space-3)] border-t border-[var(--ds-border)] p-[var(--ds-space-3)]">
          {footer}
        </div>
      )}
    </section>
  );
}

/**
 * Label and explanation on the left, control on the right. Use for switches
 * and short selects; a text input that needs a full-width measure uses
 * `Field` directly instead.
 *
 * The row owns the accessible name and description of its control, so a
 * switch dropped into `control` is labelled without the caller remembering to
 * do it (UI013).
 */
export function SettingsRow({
  label,
  description,
  control,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  label: React.ReactNode;
  description?: React.ReactNode;
  control: React.ReactElement;
}) {
  const id = React.useId();
  const labelId = `${id}-label`;
  const descriptionId = `${id}-description`;

  return (
    <div
      className={cn(
        "flex min-w-0 flex-wrap items-start justify-between gap-[var(--ds-space-4)]",
        className,
      )}
      {...props}
    >
      <div className="min-w-0 max-w-[var(--ds-measure-form)]">
        <div id={labelId} className="text-sm font-medium">
          {label}
        </div>
        {description && (
          <p id={descriptionId} className="mt-1 text-sm text-[var(--ds-muted)]">
            {description}
          </p>
        )}
      </div>
      <div className="shrink-0">
        <Slot aria-labelledby={labelId} aria-describedby={description ? descriptionId : undefined}>
          {control}
        </Slot>
      </div>
    </div>
  );
}
