# Linear reference matrix

Research date: 2026-08-08  
Product baseline: Linear UI refresh published 2026-03-12

This document separates public evidence from implementation judgment. “Match”
means equivalent product grammar, geometry, density, hierarchy, states, and
interaction quality. It does not mean copying Linear names, logos, copy,
screenshots, or proprietary assets.

## Evidence boundary

| Area | Publicly observed | SDK decision |
| --- | --- | --- |
| Shell | App → location bar → view bar → content; persistent inverted-L chrome | `AppShell` owns one main landmark, a 232px sidebar, 44px location bar, compact view bar, and optional 320px inspector |
| Hierarchy | Content has strongest contrast; global chrome and inactive navigation recede | Separate canvas, chrome, content, hover, selected, overlay, text, and border semantics |
| Density | Compact controls, dense list rows, small refined icons, slightly more breathing room in navigation | 28/32/36px controls, 28/36/40px rows, 14/16px icons, 4px spacing grid |
| Surfaces | Fewer separators, rounded soft boundaries, tactical elevation | Planar content; low-contrast structural borders; shadows only for floating layers |
| Typography | Inter Display for headings and Inter for interface text | Consumer-overridable display/sans tokens; 11/12/13/14/18/20px named scale |
| Themes | LCH generation from base, accent, and contrast; light/dark/custom/high contrast | OKLCH semantic tokens, namespaced theme/contrast/density selectors, contrast matrix tests |
| Lists | Row-first layout; keyboard highlight and selection; bottom bulk toolbar | Real identity link inside each row, distinct hover/focus/selected states, visible selection actions |
| Inspector | Split detail view with contextual property panel | Inline inspector on wide screens; Sheet is the explicit narrow-screen composition |
| Commands | Contextual command menu, workspace search, visible shortcut hints | One command definition should feed buttons, menus, shortcuts, and command search |
| Mobile | Purpose-built navigation, not a squeezed desktop | Sidebar collapses first; inspector becomes a Sheet; secondary controls move to overflow |

## Measured public reference

Measurements below were taken from the DOM/CSS of Linear’s public 2026 product
mock on its homepage. They describe that public composition, not a private
production token contract.

| Element | Measured reference |
| --- | ---: |
| App frame background | `rgb(9 10 11)` |
| Content surface | `rgb(18 19 20)` |
| Primary operational text | `rgb(208 214 224)` |
| Quiet text in the public mock | `rgb(98 102 109)` |
| Bright text | `rgb(247 248 248)` |
| Sidebar width | `232px` |
| Sidebar row | `28px` high, 6px horizontal inset, 6px radius |
| Sidebar type | `13px`, approximately 510 weight |
| Location bar | `44px` high |
| Location label | `12px`, approximately 510 weight |
| Issue title | `20px`, approximately 590 weight, 26.6px line height |
| Split columns | `673px` work area + `320px` inspector in the measured mock |
| Inspector labels | `11px`, approximately 510 weight |

The SDK slightly raises secondary-text contrast where the observed mock would
not meet WCAG AA for normal-size text. Fidelity never overrides accessibility.

## Current direction

Linear’s March 2026 refresh documents these design moves:

- sidebar and global chrome are dimmer than the work;
- inactive navigation is quieter and icons are smaller;
- compact tabs use rounded items and may use icon-only forms when recognition is strong;
- team icons no longer need colored background tiles;
- separators are fewer and softer;
- headers, navigation, and view controls share consistent geometry;
- default neutrals are warmer and less saturated than the earlier blue-gray palette.

The canonical references are [A calmer interface for a product in motion](https://linear.app/now/behind-the-latest-design-refresh)
and the [March 2026 UI refresh changelog](https://linear.app/changelog/2026-03-12-ui-refresh).

## Interaction contracts

### Selection and navigation

Linear documents `J`/`K` or arrows for row movement, `X` for selection,
Shift-modified range selection, Command/Control+A for all, and Escape to clear.
Bulk actions appear in a bottom toolbar; right-click and command surfaces are
accelerators, not exclusive action paths. See [Selecting issues](https://linear.app/docs/select-issues).

The SDK keeps hover, keyboard focus, and selection separate. A row is not a
pseudo-link: its identity cell contains a real link so browser and router
semantics remain intact.

### Search and commands

Linear documents Command/Control+K for contextual commands, `/` for workspace
search, `?` for shortcut help, and single-letter actions for common issue
properties. See [Search](https://linear.app/docs/search), [Creating issues](https://linear.app/docs/creating-issues),
and [Peek](https://linear.app/docs/peek).

Product implementations should use one command registry and suspend
single-letter shortcuts while focus is in editable content.

### Status and priority

Workflow categories preserve shape and text cues: Triage, Backlog, Unstarted,
Started, Completed, Canceled, and the reserved Duplicate state. Priority is
None, Low, Medium, High, or Urgent. Color is customizable and therefore cannot
carry meaning alone. See [Configuring workflows](https://linear.app/docs/configuring-workflows)
and [Issue priority](https://linear.app/docs/priority).

## Theme model

[How we redesigned the Linear UI](https://linear.app/now/how-we-redesigned-the-linear-ui)
describes themes generated in LCH from base color, accent color, and contrast,
then exposed through semantic aliases. The SDK follows the architecture—not a
private token dump—with these public groups:

- surface: canvas, chrome, content, subtle, hover, selected, overlay, scrim;
- content: primary, secondary, quiet, inverse;
- boundary: decorative, interactive, strong, focus;
- action: accent, hover, foreground, destructive;
- status: success, warning, danger with text and tinted surfaces;
- geometry: spacing, control/row/icon sizes, shell widths, radii, measure;
- behavior: elevation, z-index, duration, easing, density, contrast.

Every declared foreground/surface and interactive-boundary pair is checked in
light and dark themes. High contrast strengthens boundaries and focus without
changing the component API.

## Verification standard

A component or pattern is not “Linear-quality” because one screenshot looks
similar. It must pass:

1. typed public API and packed-package consumption;
2. keyboard, focus restoration, and accessible-name behavior;
3. realistic default/loading/empty/no-results/error/dense states;
4. desktop, narrow, and touch reflow where applicable;
5. light, dark, high-contrast, and reduced-motion behavior;
6. token, registry, render, contrast, axe, interaction, and visual checks;
7. explicit review of every changed screenshot baseline.

## Fidelity limit

Linear does not publish exact current product spacing, radius, typography,
shadow, duration, easing, or breakpoint tokens. Public marketing compositions
may be scaled. A provable one-to-one pixel claim therefore requires authorized,
authenticated reference capture at named routes, states, themes, and viewports.
Until then, the SDK promises research-backed behavioral and structural parity,
not access to proprietary source or an affiliation with Linear.
