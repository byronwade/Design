"use client";

import * as React from "react";
import * as TabsPrimitive from "@radix-ui/react-tabs";
import { cn, focusRing } from "../../lib/utils";

/**
 * Peer views of one object that the user switches between without losing
 * their place. Tabs are not a navigation system and not a way to hide
 * required steps: if the user must complete every section, it is a form or a
 * guided flow, not tabs.
 *
 * `underline` is the default for record workspaces. `segmented` is for
 * compact mode switches inside a toolbar or card.
 */
export function Tabs({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Root>) {
  return <TabsPrimitive.Root className={cn("min-w-0", className)} {...props} />;
}

export function TabsList({
  className,
  variant = "underline",
  ...props
}: React.ComponentProps<typeof TabsPrimitive.List> & {
  variant?: "underline" | "segmented";
}) {
  return (
    <TabsPrimitive.List
      data-variant={variant}
      className={cn(
        "flex min-w-0 items-center overflow-x-auto",
        variant === "underline" && "gap-[var(--ds-space-4)] border-b border-[var(--ds-border)]",
        variant === "segmented" &&
          "gap-[var(--ds-space-1)] rounded-[var(--ds-radius-control)] border border-[var(--ds-border)] bg-[var(--ds-surface-subtle)] p-[var(--ds-space-1)]",
        className,
      )}
      {...props}
    />
  );
}

export function TabsTrigger({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Trigger>) {
  return (
    <TabsPrimitive.Trigger
      className={cn(
        "inline-flex shrink-0 items-center gap-[var(--ds-space-2)] whitespace-nowrap text-sm font-medium",
        "text-[var(--ds-muted)] transition-colors duration-[var(--ds-motion-fast)] ease-[var(--ds-ease-out)]",
        "hover:text-[var(--ds-fg)] disabled:pointer-events-none disabled:opacity-50",
        "data-[state=active]:text-[var(--ds-fg)]",
        // Underline list
        "[[data-variant=underline]_&]:h-9 [[data-variant=underline]_&]:border-b-2 [[data-variant=underline]_&]:border-transparent [[data-variant=underline]_&]:-mb-px",
        "[[data-variant=underline]_&][data-state=active]:border-[var(--ds-accent)]",
        // Segmented list
        "[[data-variant=segmented]_&]:h-[var(--ds-control-sm)] [[data-variant=segmented]_&]:rounded-[var(--ds-radius-inner)] [[data-variant=segmented]_&]:px-3",
        "[[data-variant=segmented]_&][data-state=active]:bg-[var(--ds-surface)] [[data-variant=segmented]_&][data-state=active]:shadow-[var(--ds-shadow-raised)]",
        focusRing,
        className,
      )}
      {...props}
    />
  );
}

export function TabsContent({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Content>) {
  return (
    <TabsPrimitive.Content
      className={cn("min-w-0 pt-[var(--ds-space-4)] outline-none", className)}
      {...props}
    />
  );
}
