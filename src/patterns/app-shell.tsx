import * as React from "react";
import { cn } from "../lib/utils";

export interface AppShellProps
  extends Omit<React.ComponentPropsWithRef<"div">, "children"> {
  /** A persistent AppSidebar or another navigation landmark. */
  sidebar: React.ReactNode;
  /** A compact menu or drawer trigger shown when the persistent rail is hidden. */
  mobileNavigation?: React.ReactNode;
  /** ViewToolbar or equivalent compact view chrome. */
  header: React.ReactNode;
  children: React.ReactNode;
  /** Optional supporting facts that stack on mobile and split on wide screens. */
  inspector?: React.ReactNode;
  /** Required to name the inspector landmark when it is present. */
  inspectorLabel?: string;
  mainClassName?: string;
  contentClassName?: string;
}

/**
 * The application workbench's inverted-L frame: persistent navigation to the
 * left, view chrome above, and one main landmark for the selected route.
 * Desktop panes scroll independently; mobile returns to document flow and
 * exposes a caller-supplied navigation control instead of cloning the sidebar.
 */
export function AppShell({
  sidebar,
  mobileNavigation,
  header,
  children,
  inspector,
  inspectorLabel = "Details",
  mainClassName,
  contentClassName,
  className,
  ...props
}: AppShellProps) {
  return (
    <div
      data-slot="app-shell"
      className={cn(
        "min-h-dvh min-w-0 bg-[var(--ds-bg)] font-[family-name:var(--ds-font-sans)] text-[var(--ds-fg)]",
        "md:grid md:h-dvh md:grid-cols-[var(--ds-sidebar-width)_minmax(0,1fr)] md:grid-rows-[var(--ds-topbar-height)_minmax(0,1fr)] md:overflow-hidden",
        className,
      )}
      {...props}
    >
      <div
        data-slot="app-shell-sidebar"
        className="hidden min-h-0 min-w-0 border-r border-[var(--ds-border)] md:col-start-1 md:row-span-2 md:block"
      >
        {sidebar}
      </div>

      <div
        data-slot="app-shell-topbar"
        className={cn(
          "sticky top-0 z-[var(--ds-z-sticky)] flex min-w-0 items-center border-b border-[var(--ds-border)] bg-[var(--ds-surface)]",
          "md:static md:col-start-2 md:row-start-1 md:min-h-0",
        )}
      >
        {mobileNavigation && (
          <div
            data-slot="app-shell-mobile-navigation"
            className="shrink-0 pl-[var(--ds-space-2)] md:hidden"
          >
            {mobileNavigation}
          </div>
        )}
        <div className="min-w-0 flex-1">{header}</div>
      </div>

      <main
        data-slot="app-shell-main"
        className={cn(
          "min-w-0 bg-[var(--ds-surface)]",
          "md:col-start-2 md:row-start-2 md:min-h-0 md:overflow-hidden",
          mainClassName,
        )}
      >
        <div
          data-slot="app-shell-panes"
          className={cn(
            "min-w-0 md:h-full md:overflow-y-auto xl:overflow-hidden",
            inspector &&
              "xl:grid xl:grid-cols-[minmax(0,1fr)_var(--ds-inspector-width)]",
          )}
        >
          <div
            data-slot="app-shell-content"
            className={cn(
              "min-w-0 xl:h-full xl:overflow-y-auto",
              contentClassName,
            )}
          >
            {children}
          </div>

          {inspector && (
            <aside
              data-slot="app-shell-inspector"
              aria-label={inspectorLabel}
              className={cn(
                "min-w-0 border-t border-[var(--ds-border)] bg-[var(--ds-surface-subtle)]",
                "xl:h-full xl:overflow-y-auto xl:border-l xl:border-t-0",
              )}
            >
              {inspector}
            </aside>
          )}
        </div>
      </main>
    </div>
  );
}
