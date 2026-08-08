import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Single owner for focus treatment. Focus is always visible and always
 * distinct from selection (D-004, UI013). Primitives compose this string
 * rather than restating ring geometry.
 */
export const focusRing =
  "outline-none focus-visible:ring-2 focus-visible:ring-[var(--ds-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--ds-bg)]";

/** Focus treatment for items inside an overlay, which paints its own ground. */
export const focusRingInset =
  "outline-none focus-visible:ring-2 focus-visible:ring-[var(--ds-ring)] focus-visible:ring-offset-0";

/**
 * Overlay enter/exit motion is owned by tokens.css as `ds-*` classes so the
 * system needs no animation plugin and no second motion vocabulary. Transform
 * and opacity only; the token stylesheet targets these owned motion classes
 * under reduced-motion preferences (D-003, UI014).
 */
export const overlayMotion = "ds-overlay-motion";

/**
 * Single owner for floating-surface chrome. Depth is used only where an object
 * genuinely sits above another surface, so this string is the definition of
 * "above" in the system: menus, popovers, tooltips, dialogs, sheets.
 */
export const overlaySurface =
  "rounded-[var(--ds-radius-overlay)] border border-[var(--ds-border)] bg-[var(--ds-surface-overlay)] shadow-[var(--ds-shadow-overlay)]";

/**
 * Single owner for menu-item behavior shared by DropdownMenu and Select.
 * Radix drives `data-highlighted` from both pointer and keyboard, so the
 * keyboard path is never a second-class visual state.
 */
export const menuItemBase =
  "relative flex cursor-default select-none items-center gap-[var(--ds-space-2)] rounded-[var(--ds-radius-control)] px-[var(--ds-space-2)] py-1.5 text-sm outline-none data-[highlighted]:bg-[var(--ds-surface-subtle)] data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0";
