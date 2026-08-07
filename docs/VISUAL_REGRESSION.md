# Visual Regression

Visual regression turns design drift into a failing check instead of a memory problem.

This repository implements it over the specimen manifest: `npm run design:visual`. See `docs/SPECIMENS.md` for the harness, the baseline matrix, and the regeneration protocol.

## What it is good for

Screenshot tests are strongest for spacing, typography, borders, radii, shell geometry, icon alignment, responsive composition, and state presentation.

They do not prove accessibility, semantics, keyboard behavior, or correctness. Run those separately — the same command also runs an axe pass and a layout pass, and `npm run design:verify` covers registry, token, type, contrast, and render checks.

## Determinism is engineered

A baseline that flickers gets ignored, and an ignored baseline is worse than none because it still costs review time. Every source of difference is removed deliberately:

- **Same rasterizer.** Pin the Playwright version exactly, not with a caret. A different Chromium build renders different subpixels.
- **Same font.** Pin a webfont in the harness. `system-ui` is a different face on every machine.
- **No timers.** Force reduced motion, disable animations at capture, hide the caret. A blinking caret alone will flip pixels between two identical runs.
- **Fixed data and clock.** Specimen fixtures are static. Nothing derives from `Date.now()`.
- **1x scale.** `scale: "css"` keeps images independent of device pixel ratio.

A small residual tolerance absorbs anti-aliasing differences across kernels. Keep it tight enough that a moved border still fails.

## Capture artifacts are not design

Some things look like bugs only because of how a screenshot is taken. A full-page capture expands the viewport to the document height, which puts sticky elements in the middle of the page, floating over content.

Neutralize those during capture rather than shipping a misleading baseline — and record what the neutralization costs. Here, sticky positioning is released at capture time, so sticky *behavior* is not screenshot-covered and belongs to interaction tests.

## Scope

Prefer a small high-value canonical baseline set over thousands of fragile screenshots. Protect canonical specimens at representative desktop, narrow, and touch viewports, in both themes, including the states where appearance changes materially — loading, empty, no-results, error, dense.

Do not screenshot every component in every variant. Components are covered transitively by the specimens that use them, and the specimens are the thing the system actually promises.

## Review

A baseline change is a design decision, not a chore. The review says which decision changed and why. If a diff cannot be explained, it is a regression, however plausible it looks.
