import * as React from "react";
import { cn } from "../lib/utils";

/**
 * What happened to this record, newest first.
 *
 * An ordered list, because the order is the meaning. Every entry carries both
 * an actor and a time: an activity line that says only what changed leaves the
 * reader asking who and when, which is the whole reason they opened the feed.
 * Making them required props rather than optional decoration is the point of
 * owning this.
 */
export function ActivityFeed({ className, ...props }: React.ComponentProps<"ol">) {
  return <ol className={cn("space-y-[var(--ds-space-4)]", className)} {...props} />;
}

export function ActivityItem({
  actor,
  at,
  children,
  className,
  ...props
}: React.ComponentProps<"li"> & {
  /** Who did it — a person, a team, or the system. */
  actor: React.ReactNode;
  /** When, in the same time vocabulary the rest of the page uses. */
  at: React.ReactNode;
}) {
  return (
    <li className={cn("text-sm", className)} {...props}>
      <p className="text-[var(--ds-fg)]">{children}</p>
      <p className="mt-1 text-xs text-[var(--ds-muted)]">
        {actor} · {at}
      </p>
    </li>
  );
}
