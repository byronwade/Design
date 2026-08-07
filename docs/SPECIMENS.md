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

## Mounting the library

Iterate the manifest in a development-only route. No specimen-specific wiring — a new specimen appears the moment it is added to the array.

```tsx
// app/design-system/[id]/page.tsx — development builds only
import { getSpecimen, specimens } from "@/design/specimens";

export function generateStaticParams() {
  return specimens.map((specimen) => ({ id: specimen.id }));
}

export default function SpecimenPage({ params }: { params: { id: string } }) {
  const specimen = getSpecimen(params.id);
  if (!specimen) return null;

  return (
    <>
      {specimen.states.map((state) => (
        <section key={state} data-specimen={specimen.id} data-state={state}>
          {specimen.render(state)}
        </section>
      ))}
    </>
  );
}
```

Keep the route out of production builds. It ships realistic-looking data, and a specimen that leaks into production is a support ticket waiting to happen.

## Screenshot baselines

The manifest is the test matrix. Enumerate it rather than maintaining a parallel list:

```ts
for (const specimen of specimens) {
  for (const state of specimen.states) {
    for (const viewport of specimen.viewports) {
      test(`${specimen.id}-${state}-${viewport}`, async ({ page }) => {
        await page.setViewportSize(VIEWPORTS[viewport]);
        await page.goto(`/design-system/${specimen.id}?state=${state}`);
        await expect(page).toHaveScreenshot(`${specimen.id}-${state}-${viewport}.png`);
      });
    }
  }
}
```

Baseline names are `{specimen}-{state}-{viewport}.png`. Follow `docs/VISUAL_REGRESSION.md` for deterministic fonts, disabled animation, and fixed clocks.

A changed baseline is a design decision. The review states which decision changed and why — "screenshots updated" is not a reason.

## Adding or changing a specimen

Add one when a screen type recurs across products and agents keep re-deciding it. Five well-maintained specimens beat twenty stale ones.

1. Confirm the pattern exists. If it does not, that is the actual work — patterns before specimens.
2. Build it from registered primitives and components only.
3. Render every state the screen can reach.
4. Write `rationale`, `mayVary`, and `mustNotVary` before considering it done.
5. Register it in `registry.json` and export it from `src/specimens/index.tsx`. `npm run design:registry` fails if either is missed.
6. Add screenshot baselines and review them deliberately.

When changing one, say which of `mustNotVary` you are changing. If the answer is none of them, the change belongs in the consuming product, not here.
