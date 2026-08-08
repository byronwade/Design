import type * as React from "react";

/**
 * The reachable states every canonical screen must be able to render.
 *
 * A specimen that only shows the happy path is the reason agents invent their
 * own loading spinners and empty copy. Declaring the state matrix makes the
 * unglamorous states first-class and screenshot-testable (D-009, D-011).
 */
export type SpecimenState =
  | "default"
  /** Data is on its way; layout is already holding its shape. */
  | "loading"
  /** Nothing exists yet — first run. */
  | "empty"
  /** Records exist but the current filters exclude all of them. */
  | "no-results"
  /** The request failed and the user needs a way back. */
  | "error"
  /** Realistic upper-bound volume, where alignment and truncation break. */
  | "dense";

export type SpecimenViewport = "desktop" | "narrow" | "touch";

export type SurfaceProfile = "workbench" | "guided" | "evidence" | "showcase";

/**
 * A canonical screen plus the reasoning that makes it usable as a reference.
 *
 * `rationale`, `mayVary`, and `mustNotVary` are the part agents actually need:
 * a rendered screen alone tells them what it looks like but not which parts
 * were decisions. Without that split, every reuse is a guess.
 */
export interface SpecimenDefinition {
  id: string;
  title: string;
  /** Who is here and what they are trying to do. */
  job: string;
  profile: SurfaceProfile;
  /** Registry name of the pattern this screen is built from. */
  pattern: string;
  /** Why this composition exists and what it is protecting. */
  rationale: string;
  /** Choices a consuming product is expected to change. */
  mayVary: string[];
  /** Choices that carry the design decision and must survive reuse. */
  mustNotVary: string[];
  states: SpecimenState[];
  viewports: SpecimenViewport[];
  render: (state: SpecimenState) => React.ReactElement;
}
