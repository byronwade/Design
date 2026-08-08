import type { SpecimenViewport } from "./types";

/**
 * Representative viewports for the specimen library.
 *
 * These are the widths the system claims to have designed for, so they are
 * part of the specimen contract rather than a test fixture: the harness sizes
 * its preview with them and the screenshot baselines are captured at them.
 *
 * They are not the Tailwind breakpoints. A breakpoint is where layout is
 * allowed to change; these are the places we promise to have looked.
 */
export const VIEWPORTS: Record<SpecimenViewport, { width: number; height: number; label: string }> =
  {
    /** Two-column workbench with room for an inspector. */
    desktop: { width: 1440, height: 900, label: "Desktop 1440" },
    /** The width where inspectors stack and command regions wrap. */
    narrow: { width: 820, height: 1000, label: "Narrow 820" },
    /** Phone. Touch targets, single column, thumb-reachable actions. */
    touch: { width: 390, height: 844, label: "Touch 390" },
  };
