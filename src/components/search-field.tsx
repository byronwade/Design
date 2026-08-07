"use client";

import * as React from "react";
import { Search } from "lucide-react";
import { cn } from "../lib/utils";
import { Input } from "./ui/input";

/**
 * The command region's search control. It exists so every index page searches
 * the same way: a labelled `type="search"` input with a leading icon and an
 * explicit scope hint, rather than a bare input with a magnifying glass
 * pasted next to it.
 *
 * The label is visually hidden by default but always present (UI013).
 */
export function SearchField({
  className,
  label = "Search",
  ...props
}: React.ComponentProps<typeof Input> & { label?: string }) {
  const id = React.useId();
  return (
    <div className={cn("relative min-w-0", className)}>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <Search
        aria-hidden
        className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[var(--ds-muted)]"
      />
      <Input id={id} type="search" className="pl-9" {...props} />
    </div>
  );
}
