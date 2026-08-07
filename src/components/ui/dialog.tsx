"use client";

import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { cn, focusRing, overlaySurface } from "../../lib/utils";

/**
 * Modal interruption. Justified when the task must be finished or abandoned
 * before the underlying work continues — confirmation of a destructive or
 * irreversible action, or a short focused decision.
 *
 * A dialog is not a place to put a page. If the content needs its own
 * navigation, scrolling structure, or more than a few fields, use a `Sheet`
 * or a route.
 *
 * `DialogContent` requires a `DialogTitle`; Radix will warn otherwise and the
 * dialog would have no accessible name (UI013).
 */
export const Dialog = DialogPrimitive.Root;
export const DialogTrigger = DialogPrimitive.Trigger;
export const DialogClose = DialogPrimitive.Close;

export function DialogContent({
  className,
  children,
  showClose = true,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Content> & { showClose?: boolean }) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay
        className="ds-scrim-motion fixed inset-0 z-[var(--ds-z-overlay)] bg-[var(--ds-scrim)]"
      />
      <DialogPrimitive.Content
        className={cn(
          "ds-dialog-motion fixed left-1/2 top-1/2 z-[var(--ds-z-overlay)] w-[calc(100%-var(--ds-space-8))] max-w-[var(--ds-measure-form)]",
          "-translate-x-1/2 -translate-y-1/2",
          "max-h-[calc(100dvh-var(--ds-space-8))] overflow-y-auto",
          "p-[var(--ds-space-6)]",
          overlaySurface,
          className,
        )}
        {...props}
      >
        {children}
        {showClose && (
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
        )}
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}

export function DialogHeader({ className, ...props }: React.ComponentProps<"header">) {
  return (
    <header
      className={cn("flex flex-col gap-[var(--ds-space-1)] pr-[var(--ds-space-8)]", className)}
      {...props}
    />
  );
}

export function DialogTitle({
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

export function DialogDescription({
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

/** Actions read left-to-right as cancel then commit; the commit action is last. */
export function DialogFooter({ className, ...props }: React.ComponentProps<"footer">) {
  return (
    <footer
      className={cn(
        "mt-[var(--ds-space-6)] flex flex-col-reverse gap-[var(--ds-space-2)] sm:flex-row sm:justify-end",
        className,
      )}
      {...props}
    />
  );
}
