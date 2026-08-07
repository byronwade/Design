"use client";

import * as React from "react";
import * as TooltipPrimitive from "@radix-ui/react-tooltip";
import { cn, overlayMotion } from "../../lib/utils";

/**
 * Names or clarifies a control the user can already see. A tooltip is not a
 * place for instructions, validation, or anything a touch or keyboard user
 * would need — inline help comes first (`FieldDescription`).
 *
 * For an icon-only button, the accessible name belongs on the button itself;
 * the tooltip repeats it visually, it does not supply it.
 */
export const TooltipProvider = TooltipPrimitive.Provider;
export const Tooltip = TooltipPrimitive.Root;
export const TooltipTrigger = TooltipPrimitive.Trigger;

export function TooltipContent({
  className,
  sideOffset = 6,
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Content>) {
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Content
        sideOffset={sideOffset}
        className={cn(
          overlayMotion,
          "z-[var(--ds-z-popover)] max-w-[16rem] rounded-[var(--ds-radius-control)]",
          "bg-[var(--ds-fg)] px-[var(--ds-space-2)] py-1 text-xs text-[var(--ds-bg)]",
          "shadow-[var(--ds-shadow-overlay)]",
          className,
        )}
        {...props}
      />
    </TooltipPrimitive.Portal>
  );
}
