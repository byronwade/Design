"use client";

import * as React from "react";
import * as RadioGroupPrimitive from "@radix-ui/react-radio-group";
import { cn, focusRing } from "../../lib/utils";

/**
 * Exclusive choice among a small, visible set. When options exceed roughly
 * seven, or their labels need truncation, use `Select` instead.
 */
export function RadioGroup({
  className,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Root>) {
  return (
    <RadioGroupPrimitive.Root
      className={cn("grid gap-[var(--ds-space-2)]", className)}
      {...props}
    />
  );
}

export function RadioGroupItem({
  className,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Item>) {
  return (
    <RadioGroupPrimitive.Item
      className={cn(
        "peer size-4 shrink-0 rounded-[var(--ds-radius-pill)]",
        "border border-[var(--ds-border-control)] bg-[var(--ds-surface)]",
        "transition-[border-color] duration-[var(--ds-motion-fast)] ease-[var(--ds-ease-out)]",
        "hover:border-[var(--ds-accent)]",
        "data-[state=checked]:border-[var(--ds-accent)]",
        "disabled:cursor-not-allowed disabled:opacity-50",
        focusRing,
        className,
      )}
      {...props}
    >
      <RadioGroupPrimitive.Indicator className="flex size-full items-center justify-center">
        <span className="size-2 rounded-[var(--ds-radius-pill)] bg-[var(--ds-accent)]" />
      </RadioGroupPrimitive.Indicator>
    </RadioGroupPrimitive.Item>
  );
}
