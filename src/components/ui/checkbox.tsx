"use client";

import * as React from "react";
import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import { Check, Minus } from "lucide-react";
import { cn, focusRing } from "../../lib/utils";

/**
 * Binary or indeterminate selection. Always paired with a visible label —
 * `Field` + `FieldLabel`, or a wrapping label element.
 */
export function Checkbox({
  className,
  ...props
}: React.ComponentProps<typeof CheckboxPrimitive.Root>) {
  return (
    <CheckboxPrimitive.Root
      className={cn(
        "peer size-4 shrink-0 rounded-[var(--ds-radius-tight)]",
        "border border-[var(--ds-border-control)] bg-[var(--ds-surface)]",
        "transition-[background-color,border-color] duration-[var(--ds-motion-fast)] ease-[var(--ds-ease-out)]",
        "hover:border-[var(--ds-accent)]",
        "data-[state=checked]:border-[var(--ds-accent)] data-[state=checked]:bg-[var(--ds-accent)] data-[state=checked]:text-[var(--ds-accent-fg)]",
        "data-[state=indeterminate]:border-[var(--ds-accent)] data-[state=indeterminate]:bg-[var(--ds-accent)] data-[state=indeterminate]:text-[var(--ds-accent-fg)]",
        "disabled:cursor-not-allowed disabled:opacity-50",
        "aria-[invalid=true]:border-[var(--ds-danger)]",
        focusRing,
        className,
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator className="flex items-center justify-center text-current">
        {props.checked === "indeterminate" ? (
          <Minus aria-hidden className="size-3" strokeWidth={3} />
        ) : (
          <Check aria-hidden className="size-3" strokeWidth={3} />
        )}
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
}
