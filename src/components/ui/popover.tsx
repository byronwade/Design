"use client";

import * as React from "react";
import * as PopoverPrimitive from "@radix-ui/react-popover";
import { cn, overlayMotion, overlaySurface } from "../../lib/utils";

/**
 * Non-modal contextual surface for secondary controls that belong to a
 * specific object or trigger: a filter editor, a column picker, a small form.
 *
 * Contextual does not mean secret. What lives here stays discoverable from
 * the primary path.
 */
export const Popover = PopoverPrimitive.Root;
export const PopoverTrigger = PopoverPrimitive.Trigger;
export const PopoverAnchor = PopoverPrimitive.Anchor;
export const PopoverClose = PopoverPrimitive.Close;

export function PopoverContent({
  className,
  align = "start",
  sideOffset = 6,
  ...props
}: React.ComponentProps<typeof PopoverPrimitive.Content>) {
  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Content
        align={align}
        sideOffset={sideOffset}
        className={cn(
          overlayMotion,
          overlaySurface,
          "z-[var(--ds-z-popover)] w-[18rem] p-[var(--ds-space-4)] outline-none",
          className,
        )}
        {...props}
      />
    </PopoverPrimitive.Portal>
  );
}
