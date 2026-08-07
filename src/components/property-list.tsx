import * as React from "react";
import { cn } from "../lib/utils";

/**
 * Labelled facts about one object — the inspector staple.
 *
 * It is a real description list, which is the part that gets rebuilt wrongly:
 * the obvious hand-rolled version puts `<dt>`/`<dd>` pairs directly inside a
 * `<div>`, or gives up and uses a two-column table, and either way the
 * relationship between label and value stops being expressed in the markup.
 * Grouping rows in `<div>` wrappers inside a `<dl>` is the one arrangement
 * that keeps the semantics and allows the grid.
 *
 * Values wrap rather than truncate. An address or a contact name that is
 * cut off mid-word is worse than a taller row.
 */
export function PropertyList({ className, ...props }: React.ComponentProps<"dl">) {
  return <dl className={cn("space-y-[var(--ds-space-3)]", className)} {...props} />;
}

export function Property({
  label,
  value,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  label: React.ReactNode;
  value: React.ReactNode;
}) {
  return (
    <div
      className={cn("grid grid-cols-[7rem_minmax(0,1fr)] gap-[var(--ds-space-3)]", className)}
      {...props}
    >
      <dt className="text-[var(--ds-muted)]">{label}</dt>
      <dd className="min-w-0 break-words">{value}</dd>
    </div>
  );
}
