import { specimens } from "../src/specimens/index";
import type { SpecimenState, SpecimenViewport } from "../src/specimens/types";

export interface Shot {
  specimenId: string;
  state: SpecimenState;
  viewport: SpecimenViewport;
  theme: "light" | "dark";
  name: string;
}

/**
 * The baseline matrix is deliberate, not exhaustive.
 *
 * Capturing every specimen in every state at every viewport in both themes
 * would produce hundreds of images that all fail together whenever a token
 * moves, which teaches reviewers to approve diffs without reading them. The
 * constitution asks for a small high-value set instead, so this covers two
 * distinct risks and nothing else:
 *
 * 1. **State presentation** — every declared state at the specimen's primary
 *    viewport. This is where empty, error, and dense composition drift.
 * 2. **Recomposition and theme** — the default state at every declared
 *    viewport in both themes. This is where responsive layout collapses and
 *    where a dark palette stops preserving hierarchy.
 *
 * A state that only breaks at a secondary viewport in dark mode is a real but
 * rare failure; interaction and accessibility tests are the cheaper sensor for
 * it. Add a targeted shot when one actually occurs.
 */
export function baselineShots(): Shot[] {
  const shots = new Map<string, Shot>();

  for (const specimen of specimens) {
    const primaryViewport = specimen.viewports[0];
    const defaultState = specimen.states[0];

    const add = (state: SpecimenState, viewport: SpecimenViewport, theme: "light" | "dark") => {
      const name = `${specimen.id}-${state}-${viewport}-${theme}`;
      if (!shots.has(name)) {
        shots.set(name, { specimenId: specimen.id, state, viewport, theme, name });
      }
    };

    for (const state of specimen.states) add(state, primaryViewport, "light");
    for (const viewport of specimen.viewports) {
      add(defaultState, viewport, "light");
      add(defaultState, viewport, "dark");
    }
  }

  return [...shots.values()];
}

/** Accessibility runs cover every state in both themes — contrast is theme-specific. */
export function accessibilityShots(): Shot[] {
  return specimens.flatMap((specimen) =>
    specimen.states.flatMap((state) =>
      (["light", "dark"] as const).map((theme) => ({
        specimenId: specimen.id,
        state,
        viewport: specimen.viewports[0],
        theme,
        name: `${specimen.id}-${state}-${theme}`,
      })),
    ),
  );
}

/**
 * Layout runs cover every state at every declared viewport. They are cheap —
 * no axe, no image comparison — and they catch the failure class that both
 * screenshots and typechecking miss: a page that scrolls sideways because
 * something escaped its container.
 */
export function layoutShots(): Shot[] {
  return specimens.flatMap((specimen) =>
    specimen.states.flatMap((state) =>
      specimen.viewports.map((viewport) => ({
        specimenId: specimen.id,
        state,
        viewport,
        theme: "light" as const,
        name: `${specimen.id}-${state}-${viewport}`,
      })),
    ),
  );
}

export function specimenUrl(
  shot: Pick<Shot, "specimenId" | "state" | "theme">,
  options: { capture?: boolean } = {},
): string {
  const params = new URLSearchParams({
    specimen: shot.specimenId,
    state: shot.state,
    theme: shot.theme,
    chrome: "off",
  });
  if (options.capture) params.set("capture", "1");
  return `/?${params.toString()}`;
}
