# Canonical Specimens

A specimen is a production-realistic screen the system stands behind. It is the answer to "what does a good version of this look like here", which is the question an agent is implicitly asking every time it invents a layout.

Specimens live in `src/specimens` and are enumerated by `src/specimens/index.tsx`. `registry.json` records the same set for machine discovery.

## What makes a specimen, rather than a demo

Four things, all required:

1. **A named job.** Who is on this screen and what they are trying to finish.
2. **A named pattern.** The Level 4 composition it is built from. A specimen that needs no pattern is a signal the pattern layer has a gap — record the gap, do not invent a page.
3. **Realistic content.** Long site names, an unassigned record, a blocked job, a negative adjustment, an amount wide enough to break alignment. Lorem ipsum hides exactly the problems specimens exist to expose.
4. **A declared state matrix.** The states this screen can actually reach, all rendered from the same component.

Plus the part agents cannot infer from pixels:

- `rationale` — why this composition exists and what it protects.
- `mayVary` — the choices a consuming product is expected to change.
- `mustNotVary` — the choices that carry the design decision.

Without the `mayVary` / `mustNotVary` split, every reuse is a guess, and the guesses drift in different directions.

## The state matrix

| State | Question it answers |
| --- | --- |
| `default` | What does this look like when everything is normal? |
| `loading` | Does the layout hold its shape while data arrives? |
| `empty` | Nothing exists yet — does the screen teach and offer the first action? |
| `no-results` | Records exist but filters excluded them — is the way back obvious? |
| `error` | Something failed — does the user learn what happened and how to recover? |
| `dense` | At realistic upper-bound volume, does alignment or truncation break? |

`empty` and `no-results` are different screens with different copy. Collapsing them is the most common specimen failure: a first-run user gets told to clear filters they never set.

Not every screen reaches every state. Declare the ones it does; the check enforces that the declaration exists, not that it is maximal.

## The harness

`npm run harness:dev` serves the specimen library at `http://localhost:5199`. It is the `/design-system` route, built from the system's own primitives.

Every piece of state that affects what is rendered lives in the URL, so any view is addressable:

| Param | Values | Meaning |
| --- | --- | --- |
| `specimen` | manifest id | which screen |
| `state` | a declared state | which state of it |
| `theme` | `light` \| `dark` | which palette |
| `chrome` | `off` | render the specimen alone, no harness UI |
| `capture` | `1` | apply screenshot-only neutralizations |

That is also why the screenshot suite needs no hooks into the app: every baseline has an address a human can open to see exactly what the machine compared.

`capture=1` releases `position: sticky` and hides carets. Both are capture artifacts, not design: a full-page screenshot expands the viewport to the document height, which strands sticky elements in the middle of the page, and a blinking caret flips pixels between otherwise identical runs. Sticky *behavior* is therefore not covered by screenshots.

To mount the library inside a consuming product instead, iterate the manifest in a development-only route:

```tsx
// app/design-system/[id]/page.tsx — development builds only
import { getSpecimen, specimens } from "@/design/specimens";

export function generateStaticParams() {
  return specimens.map((specimen) => ({ id: specimen.id }));
}

export default function SpecimenPage({ params }: { params: { id: string } }) {
  const specimen = getSpecimen(params.id);
  return specimen ? specimen.render("default") : null;
}
```

Keep the route out of production builds. It ships realistic-looking data, and a specimen that leaks into production is a support ticket waiting to happen.

## What protects a specimen

`npm run design:visual` runs three suites over the manifest. None of them replaces the others.

| Suite | Covers | Blind to |
| --- | --- | --- |
| appearance | spacing, type, borders, radii, composition, theme | behavior, semantics, anything that needs a click |
| layout | no page scrolls horizontally, at every state and viewport | anything visual |
| accessibility | axe WCAG 2.0/2.1/2.2 A and AA, in both themes | whether anything opens, keyboard paths |
| interactions | overlays take and restore focus, Escape closes, menus and tabs work from the keyboard, overlay appearance | screen-reader phrasing, pointer gestures |

Two of these exist because of specific failures.

The **layout** suite caught an `sr-only` label inside a table escaping its scroll container — absolutely positioned elements resolve against the nearest *positioned* ancestor, and there wasn't one — which silently widened the page at narrow viewports. Nothing visible was out there, so no screenshot review would have found it.

The **interactions** suite exists because three registered primitives — Sheet, Popover, Tooltip — had never been rendered anywhere, and the dialog this system calls a canonical destructive confirmation had never been opened. Everything typechecked. `npm run design:registry` now fails on a registered component that nothing renders, so unexercised vocabulary cannot accumulate again.

Interaction tests are the ones most likely to encode a wrong mental model rather than a real contract. The first version of the menu test asserted that one `ArrowDown` after opening reaches the first item; Radix already focuses the first item on open, so the test was flaky and its premise was wrong. When an interaction test is intermittent, suspect the assertion before the component.

`npm run design:contrast` complements the axe run. Axe only sees pairs that happen to appear in a specimen; the contrast check verifies every pair the tokens *declare*, in both themes, without a browser.

## Baselines

Baseline names are `{specimen}-{state}-{viewport}-{theme}.png`, stored in `tests/baselines/`.

The matrix is deliberate, not exhaustive — see the reasoning in `tests/specimen-matrix.ts`. Every declared state is captured at the specimen's primary viewport; the default state is captured at every declared viewport in both themes. Capturing the full cross product would produce hundreds of images that all fail together whenever a token moves, which teaches reviewers to approve diffs without reading them.

Determinism is engineered, not hoped for:

- The Playwright version is pinned **exactly**, so every environment resolves the same Chromium build. A different build is a different rasterizer.
- The harness pins a webfont, so `system-ui` never resolves to whatever the host has installed. This is a testing decision; `--ds-font-sans` is still the token a product overrides.
- Reduced motion is forced, animations are disabled at capture, and `scale: "css"` keeps images at 1x.

To regenerate after an intended change:

```bash
npm run design:baselines    # rewrites tests/baselines/
npm run design:visual       # must pass immediately afterward
```

Run the second command. A suite that only passes while regenerating is not protecting anything.

A changed baseline is a design decision. State which decision changed and why — "screenshots updated" is not a reason. If the change touches a specimen's `mustNotVary` list, that list needs updating too, and that is a bigger conversation than a diff.

## Adding or changing a specimen

Add one when a screen type recurs across products and agents keep re-deciding it. Five well-maintained specimens beat twenty stale ones.

1. Confirm the pattern exists. If it does not, that is the actual work — patterns before specimens.
2. Build it from registered primitives and components only.
3. Render every state the screen can reach.
4. Write `rationale`, `mayVary`, and `mustNotVary` before considering it done.
5. Register it in `registry.json` and export it from `src/specimens/index.tsx`. `npm run design:registry` fails if either is missed.
6. Add screenshot baselines and review them deliberately.

When changing one, say which of `mustNotVary` you are changing. If the answer is none of them, the change belongs in the consuming product, not here.
