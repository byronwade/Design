import * as React from "react";
import { cn } from "../../lib/utils";

/**
 * Scanning and exact-lookup surface. Text columns align left, numeric columns
 * and their headers align right with tabular numerals — pass `numeric` rather
 * than restating alignment per cell.
 *
 * The wrapper owns horizontal overflow so dense operational data keeps its
 * meaningful horizontal scroll instead of being wrapped into unreadable rows.
 *
 * `relative` is load-bearing, not decorative. An absolutely positioned
 * descendant — an `sr-only` column label, a positioned indicator — resolves
 * against the nearest positioned ancestor, and if there is none it resolves
 * against the viewport and escapes this container's clipping entirely. The
 * visible symptom is a page that scrolls sideways at narrow widths for no
 * apparent reason, with nothing visible out there to explain it.
 */
export function Table({ className, ...props }: React.ComponentProps<"table">) {
  return (
    <div className="relative min-w-0 overflow-x-auto">
      <table
        className={cn("w-full caption-bottom border-collapse text-sm", className)}
        {...props}
      />
    </div>
  );
}

export function TableHeader({ className, ...props }: React.ComponentProps<"thead">) {
  return (
    <thead
      className={cn("[&_tr]:border-b [&_tr]:border-[var(--ds-border)]", className)}
      {...props}
    />
  );
}

export function TableBody({ className, ...props }: React.ComponentProps<"tbody">) {
  return (
    <tbody
      className={cn(
        "[&_tr:last-child]:border-0 [&_tr]:border-b [&_tr]:border-[var(--ds-border)]",
        className,
      )}
      {...props}
    />
  );
}

export function TableFooter({ className, ...props }: React.ComponentProps<"tfoot">) {
  return (
    <tfoot
      className={cn(
        "border-t border-[var(--ds-border)] bg-[var(--ds-surface-subtle)] font-medium",
        className,
      )}
      {...props}
    />
  );
}

/** Row. Pass `selected` for selection state, which stays distinct from focus. */
export function TableRow({
  className,
  selected,
  ...props
}: React.ComponentProps<"tr"> & { selected?: boolean }) {
  return (
    <tr
      data-selected={selected || undefined}
      aria-selected={selected}
      className={cn(
        "transition-colors duration-[var(--ds-motion-fast)] ease-[var(--ds-ease-out)]",
        "hover:bg-[var(--ds-surface-subtle)]",
        "data-[selected]:bg-[var(--ds-selected)] data-[selected]:hover:bg-[var(--ds-selected)]",
        className,
      )}
      {...props}
    />
  );
}

export function TableHead({
  className,
  numeric,
  ...props
}: React.ComponentProps<"th"> & { numeric?: boolean }) {
  return (
    <th
      scope="col"
      className={cn(
        "h-[var(--ds-control-sm)] px-[var(--ds-space-3)] text-left align-middle",
        "text-xs font-medium text-[var(--ds-muted)]",
        numeric && "text-right tabular-nums",
        className,
      )}
      {...props}
    />
  );
}

export function TableCell({
  className,
  numeric,
  ...props
}: React.ComponentProps<"td"> & { numeric?: boolean }) {
  return (
    <td
      className={cn(
        "px-[var(--ds-space-3)] py-[var(--ds-space-2)] align-middle",
        numeric && "text-right tabular-nums",
        className,
      )}
      {...props}
    />
  );
}

export function TableCaption({ className, ...props }: React.ComponentProps<"caption">) {
  return (
    <caption
      className={cn("mt-[var(--ds-space-3)] text-sm text-[var(--ds-muted)]", className)}
      {...props}
    />
  );
}
