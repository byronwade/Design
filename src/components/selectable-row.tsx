"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "../lib/utils";
import { Label } from "./ui/label";

/**
 * A choice presented as a row: control, label, and the explanation that makes
 * the choice decidable.
 *
 * This exists because the same eleven lines were written three times across
 * two specimens — twice with a radio, once with a checkbox — and each copy
 * wired accessibility slightly differently. Only one of the three associated
 * its description with its control, which is exactly the kind of detail that
 * degrades on every re-typing.
 *
 * The control is a slot rather than a `type` prop, so the caller picks the
 * primitive that matches the semantics — `RadioGroupItem` for an exclusive
 * choice, `Checkbox` for an independent one — and this component owns only
 * what is common: layout, target size, and the label and description wiring.
 *
 * `boxed` draws the row as its own target, which is worth the ink when the
 * options are few and consequential. Leave it off in a dense list.
 */
export function SelectableRow({
  control,
  label,
  description,
  boxed = false,
  size = "compact",
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  /** `RadioGroupItem` or `Checkbox`. Receives id, sizing, and description wiring. */
  control: React.ReactElement;
  label: React.ReactNode;
  description?: React.ReactNode;
  boxed?: boolean;
  /** `touch` enlarges the control for thumb use in guided flows. */
  size?: "compact" | "touch";
}) {
  const reactId = React.useId();
  const controlId = `${reactId}-control`;
  const descriptionId = `${reactId}-description`;

  return (
    <div
      className={cn(
        "flex items-start gap-[var(--ds-space-3)]",
        boxed &&
          "rounded-[var(--ds-radius-control)] border border-[var(--ds-border-control)] p-[var(--ds-space-3)]",
        boxed && size === "touch" && "min-h-[var(--ds-control-touch)]",
        className,
      )}
      {...props}
    >
      <Slot
        id={controlId}
        aria-describedby={description ? descriptionId : undefined}
        className={cn("mt-0.5", size === "touch" && "size-5")}
      >
        {control}
      </Slot>
      <div className="min-w-0">
        <Label htmlFor={controlId}>{label}</Label>
        {description && (
          <p id={descriptionId} className="mt-1 text-sm text-[var(--ds-muted)]">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
