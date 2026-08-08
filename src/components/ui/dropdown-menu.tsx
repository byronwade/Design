"use client";

import * as React from "react";
import * as DropdownMenuPrimitive from "@radix-ui/react-dropdown-menu";
import { Check } from "lucide-react";
import { cn, menuItemBase, overlayMotion, overlaySurface } from "../../lib/utils";

/**
 * Accelerator surface for secondary actions on an object.
 *
 * A menu is an accelerator, never the only path to a critical action (D-008,
 * UI012). If an action matters, it also exists somewhere visible — a toolbar
 * button, the detail page, or a bulk action bar.
 */
export const DropdownMenu = DropdownMenuPrimitive.Root;
export const DropdownMenuTrigger = DropdownMenuPrimitive.Trigger;
export const DropdownMenuGroup = DropdownMenuPrimitive.Group;

export function DropdownMenuContent({
  className,
  sideOffset = 6,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Content>) {
  return (
    <DropdownMenuPrimitive.Portal>
      <DropdownMenuPrimitive.Content
        sideOffset={sideOffset}
        className={cn(
          overlayMotion,
          overlaySurface,
          "z-[var(--ds-z-popover)] min-w-[12rem] overflow-hidden p-[var(--ds-space-1)]",
          className,
        )}
        {...props}
      />
    </DropdownMenuPrimitive.Portal>
  );
}

export function DropdownMenuItem({
  className,
  destructive,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Item> & { destructive?: boolean }) {
  return (
    <DropdownMenuPrimitive.Item
      className={cn(
        menuItemBase,
        destructive &&
          "text-[var(--ds-danger)] data-[highlighted]:bg-[var(--ds-danger-surface)] data-[highlighted]:text-[var(--ds-danger)]",
        className,
      )}
      {...props}
    />
  );
}

export function DropdownMenuCheckboxItem({
  className,
  children,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.CheckboxItem>) {
  return (
    <DropdownMenuPrimitive.CheckboxItem
      className={cn(menuItemBase, "pl-[var(--ds-space-6)]", className)}
      {...props}
    >
      <span className="absolute left-[var(--ds-space-2)] flex size-4 items-center justify-center">
        <DropdownMenuPrimitive.ItemIndicator>
          <Check aria-hidden className="size-3.5" strokeWidth={3} />
        </DropdownMenuPrimitive.ItemIndicator>
      </span>
      {children}
    </DropdownMenuPrimitive.CheckboxItem>
  );
}

export function DropdownMenuLabel({
  className,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Label>) {
  return (
    <DropdownMenuPrimitive.Label
      className={cn(
        "px-[var(--ds-space-2)] py-1.5 text-xs font-medium text-[var(--ds-muted)]",
        className,
      )}
      {...props}
    />
  );
}

export function DropdownMenuSeparator({
  className,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Separator>) {
  return (
    <DropdownMenuPrimitive.Separator
      className={cn("my-[var(--ds-space-1)] h-px bg-[var(--ds-border)]", className)}
      {...props}
    />
  );
}

/** Shows the keyboard path for an action that also has a visible one. */
export function DropdownMenuShortcut({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "ml-auto font-[family-name:var(--ds-font-mono)] text-xs tracking-widest text-[var(--ds-muted)]",
        className,
      )}
      {...props}
    />
  );
}
