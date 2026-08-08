"use client";

import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { cn, focusRing } from "../../lib/utils";

/**
 * Edge-anchored overlay for secondary work that keeps the underlying context
 * visible: an inspector on narrow viewports, a filter panel, a create form
 * that would crowd a dialog.
 *
 * `right` is the narrow inspector overflow, `left` is persistent navigation
 * collapsed into an overlay, and `bottom` is the touch-first equivalent.
 */
export const Sheet = DialogPrimitive.Root;
export const SheetTrigger = DialogPrimitive.Trigger;
export const SheetClose = DialogPrimitive.Close;

export function SheetContent({
  className,
  children,
  side = "right",
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Content> & {
  side?: "left" | "right" | "bottom";
}) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay className="ds-scrim-motion fixed inset-0 z-[var(--ds-z-overlay)] bg-[var(--ds-scrim)]" />
      <DialogPrimitive.Content
        className={cn(
          "fixed z-[var(--ds-z-overlay)] flex flex-col overflow-y-auto",
          "border-[var(--ds-border)] bg-[var(--ds-surface)] shadow-[var(--ds-shadow-overlay)]",
          side === "right" &&
            "ds-sheet-motion-right inset-y-0 right-0 w-full max-w-[var(--ds-inspector-width)] border-l",
          side === "left" &&
            "ds-sheet-motion-left inset-y-0 left-0 w-full max-w-[var(--ds-sidebar-width)] border-r",
          side === "bottom" &&
            "ds-sheet-motion-bottom inset-x-0 bottom-0 max-h-[85dvh] rounded-t-[var(--ds-radius-overlay)] border-t",
          className,
        )}
        {...props}
      >
        {children}
        <DialogPrimitive.Close
          aria-label="Close"
          className={cn(
            "absolute right-[var(--ds-space-3)] top-[var(--ds-space-3)] inline-flex size-8 items-center justify-center",
            "rounded-[var(--ds-radius-control)] text-[var(--ds-muted)]",
            "transition-colors duration-[var(--ds-motion-fast)] ease-[var(--ds-ease-out)]",
            "hover:bg-[var(--ds-surface-subtle)] hover:text-[var(--ds-fg)]",
            focusRing,
          )}
        >
          <X aria-hidden className="size-4" />
        </DialogPrimitive.Close>
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}

export function SheetHeader({ className, ...props }: React.ComponentProps<"header">) {
  return (
    <header
      className={cn(
        "flex flex-col gap-[var(--ds-space-1)] border-b border-[var(--ds-border)]",
        "p-[var(--ds-space-4)] pr-[var(--ds-space-12)]",
        className,
      )}
      {...props}
    />
  );
}

export function SheetTitle({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Title>) {
  return (
    <DialogPrimitive.Title
      className={cn("text-base font-semibold tracking-tight", className)}
      {...props}
    />
  );
}

export function SheetDescription({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Description>) {
  return (
    <DialogPrimitive.Description
      className={cn("text-sm text-[var(--ds-muted)]", className)}
      {...props}
    />
  );
}

export function SheetBody({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("min-w-0 flex-1 p-[var(--ds-space-4)]", className)} {...props} />;
}

export function SheetFooter({ className, ...props }: React.ComponentProps<"footer">) {
  return (
    <footer
      className={cn(
        "flex flex-wrap items-center justify-end gap-[var(--ds-space-2)]",
        "border-t border-[var(--ds-border)] p-[var(--ds-space-4)]",
        className,
      )}
      {...props}
    />
  );
}
