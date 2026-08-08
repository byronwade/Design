import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn, focusRingInset } from "../lib/utils";

export type AppSidebarProps = React.ComponentPropsWithRef<"aside">;

/**
 * Persistent workspace navigation for the desktop rail. AppShell controls when
 * the rail is visible; this component controls its landmark and internal
 * scrolling so navigation and account controls remain reachable.
 */
export function AppSidebar({ className, ...props }: AppSidebarProps) {
  return (
    <aside
      data-slot="app-sidebar"
      className={cn(
        "flex h-full min-h-0 min-w-0 flex-col bg-[var(--ds-surface-chrome)]",
        className,
      )}
      {...props}
    />
  );
}

export type AppSidebarHeaderProps = React.ComponentPropsWithRef<"div">;

export function AppSidebarHeader({ className, ...props }: AppSidebarHeaderProps) {
  return (
    <div
      data-slot="app-sidebar-header"
      className={cn(
        "flex min-h-[var(--ds-topbar-height)] shrink-0 items-center gap-[var(--ds-space-2)] px-[var(--ds-space-3)]",
        className,
      )}
      {...props}
    />
  );
}

export interface AppSidebarNavProps extends React.ComponentPropsWithRef<"nav"> {
  /** A visible or accessible name for the navigation landmark. */
  "aria-label"?: string;
}

export function AppSidebarNav({
  className,
  "aria-label": ariaLabel = "Workspace navigation",
  ...props
}: AppSidebarNavProps) {
  return (
    <nav
      data-slot="app-sidebar-nav"
      aria-label={ariaLabel}
      className={cn(
        "min-h-0 flex-1 overflow-y-auto px-[var(--ds-space-2)] pb-[var(--ds-space-3)]",
        className,
      )}
      {...props}
    />
  );
}

export type AppSidebarSectionProps = React.ComponentPropsWithRef<"section">;

export function AppSidebarSection({ className, ...props }: AppSidebarSectionProps) {
  return (
    <section
      data-slot="app-sidebar-section"
      className={cn("mt-[var(--ds-space-3)] min-w-0", className)}
      {...props}
    />
  );
}

export type AppSidebarSectionLabelProps = React.ComponentPropsWithRef<"h2">;

export function AppSidebarSectionLabel({
  className,
  ...props
}: AppSidebarSectionLabelProps) {
  return (
    <h2
      data-slot="app-sidebar-section-label"
      className={cn(
        "mb-[var(--ds-space-1)] px-[var(--ds-space-2)] text-xs font-medium text-[var(--ds-muted)]",
        className,
      )}
      {...props}
    />
  );
}

export type AppSidebarListProps = React.ComponentPropsWithRef<"ul">;

export function AppSidebarList({ className, ...props }: AppSidebarListProps) {
  return (
    <ul
      data-slot="app-sidebar-list"
      className={cn("space-y-[var(--ds-space-1)]", className)}
      {...props}
    />
  );
}

export type AppSidebarItemProps = React.ComponentPropsWithRef<"li">;

export function AppSidebarItem({ className, ...props }: AppSidebarItemProps) {
  return (
    <li data-slot="app-sidebar-item" className={cn("min-w-0", className)} {...props} />
  );
}

export interface AppSidebarLinkProps extends React.ComponentPropsWithRef<"a"> {
  /** Merge behavior and styling onto a router link without owning routing. */
  asChild?: boolean;
  /** Marks the destination represented by the current route. */
  current?: boolean;
}

/**
 * A native link-shaped navigation item. `asChild` keeps the component neutral
 * across Next, TanStack Router, React Router, and plain anchors while
 * preserving native keyboard behavior and `aria-current` semantics.
 */
export function AppSidebarLink({
  asChild = false,
  current = false,
  className,
  "aria-current": ariaCurrent,
  ...props
}: AppSidebarLinkProps) {
  const Comp = asChild ? Slot : "a";

  return (
    <Comp
      data-slot="app-sidebar-link"
      data-current={current ? "true" : undefined}
      aria-current={current ? "page" : ariaCurrent}
      className={cn(
        "flex min-h-[var(--ds-control-sm)] min-w-0 items-center gap-[var(--ds-space-2)]",
        "rounded-[var(--ds-radius-control)] px-[var(--ds-space-2)]",
        "text-[length:var(--ds-type-ui-size)] leading-[var(--ds-type-ui-line)] font-medium text-[var(--ds-muted)]",
        "transition-colors duration-[var(--ds-motion-fast)] ease-[var(--ds-ease-out)]",
        "hover:bg-[var(--ds-surface-hover)] hover:text-[var(--ds-fg)]",
        "aria-[current=page]:bg-[var(--ds-surface-hover)] aria-[current=page]:text-[var(--ds-fg)]",
        "[&_svg]:size-[var(--ds-icon-sm)] [&_svg]:shrink-0",
        focusRingInset,
        className,
      )}
      {...props}
    />
  );
}

export type AppSidebarLinkLabelProps = React.ComponentPropsWithRef<"span">;

export function AppSidebarLinkLabel({
  className,
  ...props
}: AppSidebarLinkLabelProps) {
  return (
    <span
      data-slot="app-sidebar-link-label"
      className={cn("min-w-0 flex-1 truncate", className)}
      {...props}
    />
  );
}

export type AppSidebarLinkMetaProps = React.ComponentPropsWithRef<"span">;

export function AppSidebarLinkMeta({ className, ...props }: AppSidebarLinkMetaProps) {
  return (
    <span
      data-slot="app-sidebar-link-meta"
      className={cn("ml-auto shrink-0 text-xs text-[var(--ds-muted)]", className)}
      {...props}
    />
  );
}

export type AppSidebarFooterProps = React.ComponentPropsWithRef<"footer">;

export function AppSidebarFooter({ className, ...props }: AppSidebarFooterProps) {
  return (
    <footer
      data-slot="app-sidebar-footer"
      className={cn(
        "shrink-0 border-t border-[var(--ds-border)] p-[var(--ds-space-2)]",
        className,
      )}
      {...props}
    />
  );
}
