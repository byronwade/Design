# Visual Regression

Visual regression turns design drift into a failing check instead of a memory problem.

This repository implements it over the specimen manifest: `npm run design:visual`. See `docs/SPECIMENS.md` for the harness, the baseline matrix, and the regeneration protocol.

## What it is good for

Screenshot tests are strongest for spacing, typography, borders, radii, shell geometry, icon alignment, responsive composition, and state presentation.

They do not prove accessibility, semantics, keyboard behavior, or correctness. Run those separately — the same command also runs an axe pass, a layout pass, and an interaction pass, and `npm run design:verify` covers registry, token, type, contrast, and render checks.

Screenshots also only capture pages as they load, which leaves overlays with no coverage at all: a dialog exists only after an interaction. Capture those from the interaction suite, at viewport size rather than full page — an overlay is anchored to the viewport, and a full-page capture would show it against a stretched backdrop it never appears on.

## Determinism is engineered

A baseline that flickers gets ignored, and an ignored baseline is worse than none because it still costs review time. Every source of difference is removed deliberately:

- **Same rasterizer.** Pin the Playwright version exactly, not with a caret. A different Chromium build renders different subpixels.
- **Same font.** Pin a webfont in the harness. `system-ui` is a different face on every machine.
- **No timers.** Force reduced motion, disable animations at capture, hide the caret. A blinking caret alone will flip pixels between two identical runs.
- **Fixed data and clock.** Specimen fixtures are static. Nothing derives from `Date.now()`.
- **1x scale.** `scale: "css"` keeps images independent of device pixel ratio.

## Set the tolerance in pixels, not percent

A residual tolerance absorbs anti-aliasing along glyph edges. Express it as an absolute pixel budget, because a ratio scales with image size and that is how it hides things.

This suite learned it the expensive way. A `maxDiffPixelRatio` of 0.002 sounds strict and, on a 1440-wide page, permits roughly 3,000 changed pixels. Adding a whole ghost button to the command region changed **191** — a ghost control on a matching background is nothing but glyph ink — so the suite reported success for a new control. Tightening to `maxDiffPixels: 100` immediately surfaced nine real changes that had been passing silently.

Verify the budget is achievable rather than merely comfortable: run the suite twice without regenerating. If unchanged specimens are pixel-identical run to run, the tolerance can be small enough to catch a component, and anything larger is slack you cannot spend.

## Capture artifacts are not design

Some things look like bugs only because of how a screenshot is taken. A full-page capture expands the viewport to the document height, which puts sticky elements in the middle of the page, floating over content.

Neutralize those during capture rather than shipping a misleading baseline — and record what the neutralization costs. Here, sticky positioning is released at capture time, so sticky *behavior* is not screenshot-covered and belongs to interaction tests.

## Scope

Prefer a small high-value canonical baseline set over thousands of fragile screenshots. Protect canonical specimens at representative desktop, narrow, and touch viewports, in both themes, including the states where appearance changes materially — loading, empty, no-results, error, dense.

Do not screenshot every component in every variant. Components are covered transitively by the specimens that use them, and the specimens are the thing the system actually promises.

## Review

A baseline change is a design decision, not a chore. The review says which decision changed and why. If a diff cannot be explained, it is a regression, however plausible it looks.
