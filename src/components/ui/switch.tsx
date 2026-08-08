"use client";

import * as React from "react";
import * as SwitchPrimitive from "@radix-ui/react-switch";
import { cn, focusRing } from "../../lib/utils";

/**
 * Immediate on/off for a setting that takes effect without a save step.
 * If the change is staged until submit, use `Checkbox` instead.
 */
export function Switch({
  className,
  ...props
}: React.ComponentProps<typeof SwitchPrimitive.Root>) {
  return (
    <SwitchPrimitive.Root
      className={cn(
        "peer inline-flex h-5 w-9 shrink-0 items-center rounded-[var(--ds-radius-pill)] p-0.5",
        "border border-transparent bg-[var(--ds-border-strong)]",
        "transition-colors duration-[var(--ds-motion-fast)] ease-[var(--ds-ease-out)]",
        "data-[state=checked]:bg-[var(--ds-accent)]",
        "disabled:cursor-not-allowed disabled:opacity-50",
        focusRing,
        className,
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        className={cn(
          "pointer-events-none block size-4 rounded-[var(--ds-radius-pill)] bg-[var(--ds-surface)] shadow-[var(--ds-shadow-raised)]",
          "transition-transform duration-[var(--ds-motion-fast)] ease-[var(--ds-ease-out)]",
          "data-[state=checked]:translate-x-4 data-[state=unchecked]:translate-x-0",
        )}
      />
    </SwitchPrimitive.Root>
  );
}
