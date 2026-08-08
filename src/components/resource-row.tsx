import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn, focusRingInset } from "../lib/utils";

export interface ResourceRowProps extends React.ComponentPropsWithRef<"div"> {
  /** Visual density; both variants preserve an independently labelled control target. */
  density?: "compact" | "comfortable";
  /** Selection is visual state only; the checkbox slot owns its accessible state. */
  selected?: boolean;
}

/**
 * One resource in a list view. The row itself is intentionally not clickable:
 * navigation belongs to ResourceRowLink and selection belongs to the supplied
 * checkbox, so keyboard users get two honest, separately named controls.
 */
export function ResourceRow({
  density = "compact",
  selected = false,
  className,
  ...props
}: ResourceRowProps) {
  return (
    <div
      data-slot="resource-row"
      data-density={density}
      data-selected={selected ? "true" : undefined}
      className={cn(
        "group/resource-row grid min-w-0 grid-cols-[auto_minmax(0,1fr)_auto_auto] items-center gap-[var(--ds-space-3)]",
        "border-b border-[var(--ds-border)] px-[var(--ds-space-3)]",
        "transition-colors duration-[var(--ds-motion-fast)] ease-[var(--ds-ease-out)]",
        "hover:bg-[var(--ds-surface-hover)] data-[selected=true]:bg-[var(--ds-selected)]",
        density === "compact"
          ? "min-h-[var(--ds-row-default)] py-[var(--ds-space-1)]"
          : "min-h-[var(--ds-row-comfortable)] py-[var(--ds-space-2)]",
        className,
      )}
      {...props}
    />
  );
}

export type ResourceRowSelectionProps = React.ComponentPropsWithRef<"div">;

/** Supply a Checkbox with an `aria-label` that names the resource. */
export function ResourceRowSelection({
  className,
  ...props
}: ResourceRowSelectionProps) {
  return (
    <div
      data-slot="resource-row-selection"
      className={cn("flex shrink-0 items-center justify-center", className)}
      {...props}
    />
  );
}

export type ResourceRowLeadingProps = React.ComponentPropsWithRef<"div">;

export function ResourceRowLeading({ className, ...props }: ResourceRowLeadingProps) {
  return (
    <div
      data-slot="resource-row-leading"
      className={cn(
        "flex min-w-0 items-center gap-[var(--ds-space-3)] [&_svg]:size-[var(--ds-icon-md)] [&_svg]:shrink-0",
        className,
      )}
      {...props}
    />
  );
}

export type ResourceRowContentProps = React.ComponentPropsWithRef<"div">;

export function ResourceRowContent({ className, ...props }: ResourceRowContentProps) {
  return (
    <div
      data-slot="resource-row-content"
      className={cn("min-w-0", className)}
      {...props}
    />
  );
}

export interface ResourceRowLinkProps extends React.ComponentPropsWithRef<"a"> {
  /** Merge onto a framework router link while preserving native link semantics. */
  asChild?: boolean;
}

export function ResourceRowLink({
  asChild = false,
  className,
  ...props
}: ResourceRowLinkProps) {
  const Comp = asChild ? Slot : "a";

  return (
    <Comp
      data-slot="resource-row-link"
      className={cn(
        "block min-w-0 truncate rounded-[var(--ds-radius-tight)]",
        "text-[length:var(--ds-type-ui-size)] leading-[var(--ds-type-ui-line)] font-medium text-[var(--ds-fg)]",
        "hover:underline hover:underline-offset-2",
        focusRingInset,
        className,
      )}
      {...props}
    />
  );
}

export type ResourceRowDescriptionProps = React.ComponentPropsWithRef<"p">;

export function ResourceRowDescription({
  className,
  ...props
}: ResourceRowDescriptionProps) {
  return (
    <p
      data-slot="resource-row-description"
      className={cn("mt-[var(--ds-space-1)] truncate text-xs text-[var(--ds-muted)]", className)}
      {...props}
    />
  );
}

export type ResourceRowMetadataProps = React.ComponentPropsWithRef<"div">;

export function ResourceRowMetadata({
  className,
  ...props
}: ResourceRowMetadataProps) {
  return (
    <div
      data-slot="resource-row-metadata"
      className={cn(
        "hidden min-w-0 items-center gap-[var(--ds-space-3)] text-xs text-[var(--ds-muted)] sm:flex",
        className,
      )}
      {...props}
    />
  );
}

export type ResourceRowActionsProps = React.ComponentPropsWithRef<"div">;

export function ResourceRowActions({ className, ...props }: ResourceRowActionsProps) {
  return (
    <div
      data-slot="resource-row-actions"
      className={cn(
        "flex shrink-0 items-center gap-[var(--ds-space-1)] sm:opacity-0 sm:transition-opacity sm:duration-[var(--ds-motion-fast)] sm:ease-[var(--ds-ease-out)]",
        "sm:group-hover/resource-row:opacity-100 sm:group-focus-within/resource-row:opacity-100",
        className,
      )}
      {...props}
    />
  );
}
