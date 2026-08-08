"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Button } from "./ui/button";

/**
 * Position within a result set, and the way out of it.
 *
 * The range and total are not optional. "Previous / Next" alone tells the user
 * nothing about where they are or how much is left, and it is the version that
 * gets rebuilt every time because it is the easy half.
 *
 * Disabled edges rather than hidden ones: a control that disappears at the
 * first page makes the row reflow and leaves the user unsure whether they
 * reached the start or the button moved.
 */
export function Pagination({
  rangeStart,
  rangeEnd,
  total,
  hasPrevious = true,
  hasNext = true,
  onPrevious,
  onNext,
  className,
  ...props
}: Omit<React.ComponentProps<"nav">, "children"> & {
  rangeStart: number;
  rangeEnd: number;
  total: number;
  hasPrevious?: boolean;
  hasNext?: boolean;
  onPrevious?: () => void;
  onNext?: () => void;
}) {
  return (
    <nav
      aria-label="Pagination"
      className={cn("flex w-full flex-wrap items-center justify-between gap-[var(--ds-space-3)]", className)}
      {...props}
    >
      <span className="tabular-nums">
        Showing {rangeStart.toLocaleString("en-US")}–{rangeEnd.toLocaleString("en-US")} of{" "}
        {total.toLocaleString("en-US")}
      </span>
      <div className="flex items-center gap-[var(--ds-space-2)]">
        <Button size="sm" variant="secondary" disabled={!hasPrevious} onClick={onPrevious}>
          Previous
        </Button>
        <Button size="sm" variant="secondary" disabled={!hasNext} onClick={onNext}>
          Next
        </Button>
      </div>
    </nav>
  );
}
