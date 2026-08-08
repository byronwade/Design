import * as React from "react";
import { cn } from "../lib/utils";

export type ViewToolbarProps = React.ComponentPropsWithRef<"header">;

/**
 * Compact view chrome. This is deliberately not `role="toolbar"`: consumers
 * may place links, tabs, menus, and buttons here, and a composite toolbar role
 * would require roving-focus behavior that this structural component cannot
 * safely impose on those different controls.
 */
export function ViewToolbar({ className, ...props }: ViewToolbarProps) {
  return (
    <header
      data-slot="view-toolbar"
      className={cn(
        "flex min-h-[var(--ds-topbar-height)] min-w-0 items-center gap-[var(--ds-space-3)] px-[var(--ds-space-3)]",
        "text-[length:var(--ds-type-ui-size)] leading-[var(--ds-type-ui-line)]",
        className,
      )}
      {...props}
    />
  );
}

export type ViewToolbarLeadingProps = React.ComponentPropsWithRef<"div">;

export function ViewToolbarLeading({ className, ...props }: ViewToolbarLeadingProps) {
  return (
    <div
      data-slot="view-toolbar-leading"
      className={cn(
        "flex min-w-0 flex-1 items-center gap-[var(--ds-space-2)]",
        className,
      )}
      {...props}
    />
  );
}

export type ViewToolbarTitleProps = React.ComponentPropsWithRef<"h1">;

export function ViewToolbarTitle({ className, ...props }: ViewToolbarTitleProps) {
  return (
    <h1
      data-slot="view-toolbar-title"
      className={cn(
        "min-w-0 truncate font-[family-name:var(--ds-font-display)] font-semibold tracking-tight",
        className,
      )}
      {...props}
    />
  );
}

export type ViewToolbarContextProps = React.ComponentPropsWithRef<"div">;

export function ViewToolbarContext({ className, ...props }: ViewToolbarContextProps) {
  return (
    <div
      data-slot="view-toolbar-context"
      className={cn(
        "flex min-w-0 items-center gap-[var(--ds-space-2)] text-sm text-[var(--ds-muted)]",
        className,
      )}
      {...props}
    />
  );
}

export type ViewToolbarActionsProps = React.ComponentPropsWithRef<"div">;

export function ViewToolbarActions({ className, ...props }: ViewToolbarActionsProps) {
  return (
    <div
      data-slot="view-toolbar-actions"
      className={cn(
        "ml-auto flex shrink-0 items-center gap-[var(--ds-space-1)]",
        className,
      )}
      {...props}
    />
  );
}

export type ViewToolbarSecondaryProps = React.ComponentPropsWithRef<"div">;

export function ViewToolbarSecondary({ className, ...props }: ViewToolbarSecondaryProps) {
  return (
    <div
      data-slot="view-toolbar-secondary"
      className={cn(
        "flex min-h-[var(--ds-viewbar-height)] min-w-0 flex-wrap items-center gap-[var(--ds-space-2)]",
        "border-b border-[var(--ds-border)] bg-[var(--ds-surface)] px-[var(--ds-space-3)] py-[var(--ds-space-1)]",
        className,
      )}
      {...props}
    />
  );
}

export type ViewToolbarSeparatorProps = Omit<
  React.ComponentPropsWithRef<"div">,
  "role" | "aria-orientation"
>;

export function ViewToolbarSeparator({ className, ...props }: ViewToolbarSeparatorProps) {
  return (
    <div
      data-slot="view-toolbar-separator"
      role="separator"
      aria-orientation="vertical"
      className={cn("h-[var(--ds-space-4)] w-px shrink-0 bg-[var(--ds-border)]", className)}
      {...props}
    />
  );
}
