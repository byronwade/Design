"use client";

import * as React from "react";
import * as SelectPrimitive from "@radix-ui/react-select";
import { Check, ChevronDown, ChevronUp } from "lucide-react";
import { cn, focusRing, menuItemBase, overlayMotion, overlaySurface } from "../../lib/utils";

/**
 * Exclusive choice from a list that is too long or too incidental to show
 * inline. Under roughly seven visible options, prefer `RadioGroup` or
 * segmented `Tabs` so the choices stay readable without interaction.
 *
 * This is a listbox, not a text field: it does not accept typed values. A
 * searchable, free-entry control is a combobox and is a separate primitive
 * the system does not own yet.
 */
export const Select = SelectPrimitive.Root;
export const SelectGroup = SelectPrimitive.Group;
export const SelectValue = SelectPrimitive.Value;

export function SelectTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Trigger>) {
  return (
    <SelectPrimitive.Trigger
      className={cn(
        "flex h-[var(--ds-control-md)] w-full min-w-0 items-center justify-between gap-[var(--ds-space-2)]",
        "rounded-[var(--ds-radius-control)] border border-[var(--ds-border-control)] bg-[var(--ds-surface)]",
        "px-3 text-sm text-[var(--ds-fg)]",
        "transition-[border-color,box-shadow] duration-[var(--ds-motion-fast)] ease-[var(--ds-ease-out)]",
        "hover:border-[var(--ds-border-strong)]",
        "data-[placeholder]:text-[var(--ds-muted)]",
        "disabled:cursor-not-allowed disabled:opacity-50",
        "aria-[invalid=true]:border-[var(--ds-danger)]",
        focusRing,
        className,
      )}
      {...props}
    >
      <span className="min-w-0 truncate text-left">{children}</span>
      <SelectPrimitive.Icon asChild>
        <ChevronDown aria-hidden className="size-4 shrink-0 text-[var(--ds-muted)]" />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  );
}

export function SelectContent({
  className,
  children,
  position = "popper",
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Content>) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Content
        position={position}
        sideOffset={6}
        className={cn(
          overlayMotion,
          overlaySurface,
          "z-[var(--ds-z-popover)] max-h-[18rem] min-w-[var(--radix-select-trigger-width)] overflow-hidden",
          className,
        )}
        {...props}
      >
        <SelectPrimitive.ScrollUpButton className="flex h-6 items-center justify-center text-[var(--ds-muted)]">
          <ChevronUp aria-hidden className="size-4" />
        </SelectPrimitive.ScrollUpButton>
        <SelectPrimitive.Viewport className="p-[var(--ds-space-1)]">
          {children}
        </SelectPrimitive.Viewport>
        <SelectPrimitive.ScrollDownButton className="flex h-6 items-center justify-center text-[var(--ds-muted)]">
          <ChevronDown aria-hidden className="size-4" />
        </SelectPrimitive.ScrollDownButton>
      </SelectPrimitive.Content>
    </SelectPrimitive.Portal>
  );
}

export function SelectItem({
  className,
  children,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Item>) {
  return (
    <SelectPrimitive.Item
      className={cn(menuItemBase, "pr-[var(--ds-space-6)]", className)}
      {...props}
    >
      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
      <span className="absolute right-[var(--ds-space-2)] flex size-4 items-center justify-center">
        <SelectPrimitive.ItemIndicator>
          <Check aria-hidden className="size-3.5" strokeWidth={3} />
        </SelectPrimitive.ItemIndicator>
      </span>
    </SelectPrimitive.Item>
  );
}

export function SelectLabel({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Label>) {
  return (
    <SelectPrimitive.Label
      className={cn(
        "px-[var(--ds-space-2)] py-1.5 text-xs font-medium text-[var(--ds-muted)]",
        className,
      )}
      {...props}
    />
  );
}

export function SelectSeparator({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Separator>) {
  return (
    <SelectPrimitive.Separator
      className={cn("my-[var(--ds-space-1)] h-px bg-[var(--ds-border)]", className)}
      {...props}
    />
  );
}
