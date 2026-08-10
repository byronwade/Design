# Design

A universal design SDK for AI-assisted product development.

This repository exists to make design mechanically consistent across projects. Agents assemble approved tokens, shadcn-based primitives, shared components, page patterns, and canonical specimens before inventing UI.

## Authority

`AGENTS.md` is the operating protocol and owns instruction precedence. After
that protocol and the user request are satisfied, design decisions use this
evidence order:

1. `DESIGN.md` — design constitution and judgment.
2. `PROJECT_PROFILE_TEMPLATE.md` — per-project brand, stack, ownership, commands, and exceptions.
3. `src/styles/tokens.css` — portable semantic token baseline. The only place raw visual values live.
4. `src/components/ui/*` — shadcn-based primitives, normalized once into project tokens and states.
5. `src/components/*` — shared components built from those primitives.
6. `src/patterns/*` — approved page composition.
7. `src/specimens/*` — canonical screens with realistic data, full state matrices, and the reasoning behind them.
8. `registry.json` — machine-readable discovery, including recorded gaps.
9. `tests/baselines/*` — visual evidence. A diff here is a design decision.
10. `docs/*` — focused writing, interaction, accessibility, specimen, and research guidance.

## Core rule

**Agents assemble before they design.** Search the registry, inspect the nearest canonical specimen, then use the reuse ladder: reuse → configure → extend → extract → create. If the system is missing a required primitive or pattern, identify the gap instead of silently inventing a competing one. `registry.json` records the known gaps; add to that list rather than filling one by accident.

```bash
npm run design:list               # the complete vocabulary, grouped, with recorded gaps
npm run design:search combobox    # ranked matches by name, purpose, and variants — gaps included
```

Search before creation is D-007, and these commands are how it is done: a query that matches a recorded gap returns the gap and its warning, not silence.

## Vocabulary

**Primitives** — Alert, Badge, Button, IconButton, Card, Checkbox, Dialog, DropdownMenu, Field, Input, Label, Popover, RadioGroup, Select, Separator, Sheet, Skeleton, Switch, Table, Tabs, Textarea, Tooltip.

**Components** — AppSidebar, ViewToolbar, ResourceRow, ActivityFeed, ComparisonScale, EmptyState, Metric, Pagination, PropertyList, SearchField, SelectableRow. Each one owns a repeated contract rather than restyling a block; see `docs/COMPONENT_POLICY.md` for how that choice is made.

**Patterns** — AppShell, PageShell, ListPage, DetailPage, SettingsPage, EvidencePage, GuidedFlow.

**Specimens** — precision workbench, work orders index, work order detail, dispatch settings, revenue evidence, technician check-in. The precision workbench is the Linear-first north star; every specimen declares its real state and viewport matrix. See `docs/SPECIMENS.md`.

## The specimen library

```bash
npm run harness:dev       # the /design-system route at localhost:5199
```

Specimen, state, theme, and chrome all live in the URL, so every view — including every screenshot baseline — has an address you can open. The harness is built from the system's own primitives, because a design-system browser that invents its own buttons is evidence against the system it documents.

## Verification

```bash
npm run design:registry   # registry completeness, both directions
npm run design:check      # token, primitive, motion, and a11y-adjacent rules
npm run design:tokens     # token-owner structure: naming groups, duplicates, dark parity
npm run design:duplicates # UI008 — duplicate owners, near-duplicates, renaming wrappers
npm run design:contrast   # every declared color pair, both themes, against WCAG
npm run typecheck         # primitive and specimen contracts
npm run design:render     # every specimen, in every state it declares, actually mounts
npm run design:verify     # all of the above, no browser needed

npm run design:tokens -- --json   # the token vocabulary as DTCG-style JSON (CSS stays the source of truth)

npm run design:visual     # appearance, layout, axe, and interaction over the specimen matrix
npm run design:baselines  # regenerate screenshots after an intended change
```

`design:registry` fails when a UI file exists without a registry entry, so a component cannot be created invisibly. `design:check` fails on raw colors, arbitrary radii and shadows, stacking values outside the token scale, raw pixel dimensions, `transition: all`, unapproved icon sources, hand-built controls in patterns and specimens, inline `style` props, `--ds-*` tokens declared outside the token owner, and imports that point upward across the layer direction (UI016: tokens → primitives → components → patterns → specimens → harness). A legitimate exception is recorded at the site as `ds-allow(<rule-id>): <reason>` — the reason is mandatory, and a stale or reasonless allow is itself a violation. Adopting repositories with existing debt can run `design:check --write-baseline` to tolerate current counts, block anything new, and ratchet downward as code is touched. `design:tokens` fails on duplicate declarations, tokens outside the authorized naming groups, dark-only orphans, and raw light colors with no dark counterpart. `design:duplicates` fails when one component name has two owning files, and reports near-duplicate and renaming-wrapper candidates for review without blocking. `design:visual` additionally asserts that no specimen scrolls horizontally at any declared viewport — a failure class that neither types nor screenshots catch on their own.

## Adoption

Install the package, then import the public component, pattern, and token entry points rather than reaching into `src`:

```bash
npm install @byronwade/design
```

```tsx
import { Button, ListPage } from "@byronwade/design";
// Narrower entry points are also available:
import { Dialog } from "@byronwade/design/components/ui";
```

For a Next.js App Router project, add the SDK tokens and Tailwind source to the app's global stylesheet (adjust the relative `@source` path if the stylesheet lives somewhere else):

```css
/* src/app/globals.css */
@import "tailwindcss";
@import "@byronwade/design/tokens.css";
@source "../../node_modules/@byronwade/design/dist";
```

Keep the existing global stylesheet import in the root layout:

```tsx
// src/app/layout.tsx
import "./globals.css";
```

For TanStack Start or another Vite app, use the same package exports from the client entry and add the stylesheet once:

```tsx
// src/router.tsx (or the application's root client module)
import "./styles.css";
import { Button } from "@byronwade/design/components/ui";
```

```css
/* src/styles.css */
@import "tailwindcss";
@import "@byronwade/design/tokens.css";
@source "../node_modules/@byronwade/design/dist";
```

Then create `PROJECT_PROFILE.md` from the template, map semantic tokens to the project's brand, mount the specimen manifest under a development-only `/design-system` route, and protect it with screenshot baselines. Run the verification commands in CI. The full sequence is in `docs/ADOPTION.md`.

The package targets React 19+, Tailwind CSS 4, and Radix-based shadcn primitives. Its slot APIs remain router-neutral across Next.js and TanStack applications. The design constitution itself is framework-agnostic.
