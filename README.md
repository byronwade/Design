# Design

A universal design SDK for AI-assisted product development.

This repository exists to make design mechanically consistent across projects. Agents assemble approved tokens, shadcn-based primitives, shared components, page patterns, and canonical specimens before inventing UI.

## Authority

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
11. `AGENTS.md` — AI operating protocol.

## Core rule

**Agents assemble before they design.** Search the registry, inspect the nearest canonical specimen, then use the reuse ladder: reuse → configure → extend → extract → create. If the system is missing a required primitive or pattern, identify the gap instead of silently inventing a competing one. `registry.json` records the known gaps; add to that list rather than filling one by accident.

## Vocabulary

**Primitives** — Alert, Badge, Button, Card, Checkbox, Dialog, DropdownMenu, Field, Input, Label, Popover, RadioGroup, Select, Separator, Sheet, Skeleton, Switch, Table, Tabs, Textarea, Tooltip.

**Components** — ActivityFeed, ComparisonScale, EmptyState, Metric, Pagination, PropertyList, SearchField, SelectableRow. Each one replaced a block a specimen was inlining; see `docs/COMPONENT_POLICY.md` for how that choice is made.

**Patterns** — PageShell, ListPage, DetailPage, SettingsPage, EvidencePage, GuidedFlow.

**Specimens** — work orders index, work order detail, dispatch settings, revenue evidence, technician check-in. Each renders its own loading, empty, no-results, error, and dense states. See `docs/SPECIMENS.md`.

## The specimen library

```bash
npm run harness:dev       # the /design-system route at localhost:5199
```

Specimen, state, theme, and chrome all live in the URL, so every view — including every screenshot baseline — has an address you can open. The harness is built from the system's own primitives, because a design-system browser that invents its own buttons is evidence against the system it documents.

## Verification

```bash
npm run design:registry   # registry completeness, both directions
npm run design:check      # token, primitive, motion, and a11y-adjacent rules
npm run design:contrast   # every declared color pair, both themes, against WCAG
npm run typecheck         # primitive and specimen contracts
npm run design:render     # every specimen, in every state it declares, actually mounts
npm run design:verify     # all five, no browser needed

npm run design:visual     # appearance, layout, axe, and interaction over the specimen matrix
npm run design:baselines  # regenerate screenshots after an intended change
```

`design:registry` fails when a UI file exists without a registry entry, so a component cannot be created invisibly. `design:check` fails on raw colors, arbitrary radii and shadows, stacking values outside the token scale, raw pixel dimensions, `transition: all`, unapproved icon sources, and hand-built controls in patterns and specimens. `design:visual` additionally asserts that no specimen scrolls horizontally at any declared viewport — a failure class that neither types nor screenshots catch on their own.

## Adoption

Copy or package this SDK into a project. Create `PROJECT_PROFILE.md` from the template. Map the semantic tokens to the project's brand. Mount the specimen manifest under a development-only `/design-system` route and protect it with screenshot baselines. Run the verification commands in CI. Full sequence in `docs/ADOPTION.md`.

The component source assumes React, Tailwind CSS, and Radix-based shadcn primitives. The design constitution itself is framework-agnostic.
