---
name: Precision Workbench
status: authoritative
principle: "Quiet chrome. Precise work."
profiles: [workbench, guided, evidence, showcase]
---

# Precision Workbench

This file is a design constitution, not an inspiration board. It defines the decisions agents and humans must preserve when building user-facing software.

The first preset is grounded in Linear's publicly observable product grammar as of March 2026: compact inverted-L chrome, planar work surfaces, dense rows, split inspectors, restrained motion, and keyboard-first action. The SDK uses independent naming, copy, icons, and assets; it does not ship Linear trade dress or claim affiliation.

## Thesis

The work is visually dominant. Chrome supports it. Information is dense where comparison matters and spacious where comprehension matters. The interface is quiet until action is needed. Depth, motion, and disclosure explain behavior. Warm-neutral surfaces keep dense software calm without lowering required contrast.

A good interface makes the user's job obvious, the next useful action clear, the current state trustworthy, and recovery possible.

## Priority order

When requirements compete, protect them in this order:

1. Correct meaning, data, permissions, formulas, and user intent.
2. Accessibility, safety, and recoverability.
3. Existing product architecture and canonical ownership.
4. The user's primary job and information hierarchy.
5. Consistency with tokens, primitives, components, and patterns.
6. Responsive behavior and input-method quality.
7. Performance and perceived speed.
8. Visual polish, motion, and delight.

## Mechanical hierarchy

`tokens → shadcn-based primitives → shared components → page patterns → product pages → verification`

Product-page agents normally consume the lower levels. They do not redesign them for feature convenience.

### Level 1 — Tokens

Own color, typography, spacing, control size, radius, border, elevation, motion, z-index, and breakpoints. Product code does not introduce parallel values.

### Level 2 — Primitives

Buttons, inputs, selection controls, menus, dialogs, sheets, tooltips, tables, tabs, and other accessible interaction infrastructure. Use shadcn-compatible source components as the default base, then normalize them once into project tokens and states.

shadcn is an implementation substrate, not the visual authority.

### Level 3 — Components

Stable combinations such as SearchField, FilterBar, DataTable, EmptyState, Metric, PageHeader, DetailRow, ActivityFeed, CommandMenu, and Status.

### Level 4 — Patterns

List page, detail page, settings workbench, dashboard/evidence page, split inspector, inbox, timeline/dispatch, wizard, and other repeated compositions.

### Level 5 — Product pages

Domain-specific content fills approved patterns. Pages should almost never create new visual primitives.

## Constitution

- D-001 Pages use an approved pattern or explicitly record why none applies.
- D-002 Page-level spacing and shell geometry are owned by patterns, not individual pages.
- D-003 Product code does not introduce raw colors, arbitrary typography, radii, shadows, z-indexes, or motion values.
- D-004 Interactive controls use approved primitives. Do not hand-build accessible widget infrastructure for convenience.
- D-005 New variants belong to the canonical owner and require a semantic reason.
- D-006 New primitives are explicit design-system work, not incidental feature work.
- D-007 Registry search is mandatory before component creation.
- D-008 Critical actions cannot exist only on hover, right click, gesture, or shortcut.
- D-009 Relevant loading, empty, sparse, dense, validation, error, permission, disabled, optimistic, stale, destructive, and success states are designed.
- D-010 Existing canonical implementations outrank agent interpretation.
- D-011 Canonical specimens are protected with screenshot baselines.
- D-012 When no approved pattern exists, stop feature-level invention and identify the system gap.

## Surface profiles

### Workbench

For dense authenticated software: operations, dashboards, editors, administration, finance, scheduling, communication, and developer tools.

Use stable chrome, strong alignment, compact controls, contextual inspectors, predictable editing, keyboard acceleration, and progressive disclosure. Density is earned by comparison and throughput, not by squeezing everything.

### Guided

For mobile, onboarding, checkout, portals, approval, setup, and focused task flows.

Use one clear job at a time, comfortable targets, explicit progress, resilient recovery, and direct feedback. Optimize for interruption and imperfect attention.

### Evidence

For reports, proposals, comparisons, benchmarks, calculators, and decision pages.

Lead with the reader's question and strongest supported answer. Put alternatives on the same visual basis. Keep assumptions, exact tables, methodology, caveats, and sources available for audit without dominating the first read.

### Showcase

For marketing, launches, product storytelling, case studies, and pricing.

Composition may be cinematic and page-specific, but it remains product-led, evidence-led, accessible, and performance-budgeted. Do not force every page into a centered hero followed by cards. Every substantial page needs an organizing move specific to its subject.

## Information architecture

Start with the user's job, not the document or route category. Identify:

- who is here;
- what they need to understand or do;
- the primary object;
- the primary action;
- what state could block it;
- what evidence affects trust;
- what must be visible immediately;
- what can be progressively disclosed.

Every section answers a new question. Remove repeated summaries at equal prominence.

## Layout

Every object aligns to a deliberate edge, baseline, grid line, or optical center. Let CSS grid, flexbox, intrinsic sizing, and normal flow do layout work before JavaScript measurement.

Use space to communicate relationships. A gap has one owner. Do not repair weak grouping with random margins.

Operational tables, boards, timelines, maps, and editors may use the full work surface. Reading and focused forms use constrained measures. Do not strand dense evidence in narrow columns merely to preserve decorative whitespace.

Responsive design recomposes. It does not merely shrink desktop. Preserve readable type, usable targets, primary action access, and meaningful horizontal scrolling where the work is inherently horizontal.

## Density

Compress the work; relax the navigation and explanation around it.

High density: tables, ledgers, boards, schedules, inboxes, timelines.
Moderate density: detail workspaces, inspectors, conversations.
Low density: onboarding, auth, focused settings, guided tasks, narrative evidence.

Do not make every region equally dense or equally sparse.

## Typography

Typography establishes hierarchy before surfaces or color.

Use a small, named type scale. Equivalent peers share size, weight, line-height, and numeric treatment. Use tabular numerals for aligned comparisons. Use monospace only for code, commands, paths, timestamps, and operational identifiers.

Body copy remains comfortably readable. Rewrite before shrinking. Sentence case is the default. Avoid decorative all-caps labels and unnecessary eyebrow text.

## Color

Color communicates brand, state, risk, selection, focus, or data category. It is not filler.

Use semantic tokens. Never rely on color alone. Neutral surfaces carry most structure. Accent is scarce. Status colors remain semantically distinct from brand.

Light and dark themes preserve hierarchy rather than mechanically invert values.

## Depth and surfaces

Persistent structure is mostly planar. Use alignment, spacing, tonal separation, and crisp borders first.

Use depth tactically for interaction and overlap: menus, popovers, dialogs, sheets, floating controls, and objects that genuinely sit above another surface. Layered shadows should mimic ambient and direct light rather than one heavy blur.

A card is justified when containment communicates independent state, selection, interaction, or grouping. Do not wrap every section in a card.

Nested radii remain concentric. Child radius does not visually exceed its parent.

## Controls and forms

Controls must feel tactile without becoming ornamental.

- Labels are persistent and specific.
- Primary actions use concrete verbs.
- Help sits inline before it becomes a tooltip.
- Validation explains the fix, not only the failure.
- Destructive actions are clearly separated and recoverable where practical.
- Disabled states do not replace explanations.
- Mobile inputs remain comfortable and avoid tiny text.

## Tables and data

Tables are tools for scanning and exact lookup. Text columns align left; numeric columns and headers align right. Use consistent units and precision. Keep status, owner, date, amount, and next-action placement predictable.

Charts exist only when a relationship becomes faster to understand visually. Prefer position and length on common scales for quantitative comparison. Provide direct labels and an exact table or text alternative for material data.

## Progressive disclosure

Keep the primary path visible. Secondary capability can move into popovers, inspectors, drawers, context menus, hover controls, or command palettes when the user can still discover and access it another way.

Typical commitment ladder:

`row/card → preview → inspector/split view → full object → fullscreen editing`

Contextual does not mean secret.

## Interaction

Keyboard works everywhere it reasonably can. Focus is visible and distinct from selection. Native semantics come before ARIA. Critical actions have visible and keyboard-operable paths.

Hover may accelerate but cannot own essential functionality. Right-click and shortcuts are accelerators. Dragging has a non-drag alternative when dragging is not essential.

State changes update the smallest region capable of expressing the change while preserving location and context.

## Motion

Motion explains state change, continuity, spatial relationship, direct manipulation, or rare delight. It is rejected when it is merely decoration.

Before adding motion, evaluate frequency, purpose, duration, interruption behavior, input method, performance, and reduced-motion behavior.

Technique ladder: CSS transition → `@starting-style` → CSS keyframes → Web Animations API → approved motion library for springs, gestures, layout transitions, or coordinated exit behavior.

Prefer transform and opacity. Never use `transition: all`. High-frequency keyboard actions are usually instant. Menus and tooltips are fast. Dialogs and drawers may be slightly slower. Storytelling motion can be longer only when comprehension benefits.

Gesture motion tracks the pointer directly, preserves grab offset, remains interruptible, and uses velocity or spring behavior only when it improves physical continuity. Reduced motion removes or substitutes large positional, zoom, blur, parallax, and repetitive movement.

## Accessibility

Accessibility is architecture, not a final audit.

Use semantic HTML. Follow established WAI-ARIA interaction patterns when native elements are insufficient. Ensure complete keyboard operation, visible focus, focus restoration, labels, accessible names, non-color state cues, zoom/reflow, reduced motion, and text scaling.

Pointer targets meet WCAG 2.2 minimum sizing/spacing. Touch-first controls should generally target 44×44 CSS px or the platform's recommended comfortable size.

## Writing

Interface copy is part of the design system.

Prefer active voice, concrete verbs, stable nouns, concise sentences, numerals for counts, and locale-aware formatting. A button says what it does: `Save API key` beats `Continue`.

Errors explain what happened and how to recover. Empty states explain why the area is empty and what the user can do next. Avoid filler, vague praise, internal implementation language, and marketing tone inside operational workflows.

## AI surfaces

AI should appear where it reduces work, not because the product contains AI.

Simple requests can remain conversational. When the task requires editing, comparison, revision, selection, structured interaction, or persistent state, open the appropriate workspace, inspector, editor, or tool.

Generated content must preserve user control, editability, history, provenance when material, and clear failure/retry behavior.

## Canonical specimen library

Every consuming application should expose a development-only `/design-system` or equivalent route with production-realistic examples of tokens, primitives, components, patterns, and complete canonical screens.

Do not use toy lorem-ipsum specimens as the only reference. Maintain gold-standard screens such as a canonical list, detail page, settings page, dashboard/evidence view, dialog, empty state, and mobile/guided flow.

Pair each gold standard with:

1. rendered implementation — how it is built;
2. approved screenshot baseline — how it should look;
3. concise rationale — why the pattern exists and what may vary.

## Visual regression

Protect canonical components and pages with Playwright or equivalent screenshots at representative desktop and narrow viewports. Appearance changes become explicit review decisions instead of silent drift.

Visual regression complements, not replaces, semantic, interaction, accessibility, unit, and end-to-end tests.

## AI design linting

Recommended rule families:

- UI001 arbitrary visual value outside token owners;
- UI002 unauthorized color or semantic misuse;
- UI003 unauthorized spacing/control dimension;
- UI004 unauthorized radius/shadow;
- UI005 raw interactive element where an approved primitive exists;
- UI006 unapproved icon source;
- UI007 component creation without registry entry;
- UI008 duplicate or near-duplicate component candidate;
- UI009 route bypasses an applicable shell/pattern;
- UI010 hardcoded font value outside type owners;
- UI011 hardcoded z-index outside overlay infrastructure;
- UI012 critical action available only through hidden interaction;
- UI013 missing accessible name/focus behavior;
- UI014 motion without token/reduced-motion behavior;
- UI015 competing source of truth;
- UI016 import against the layer direction.

Baseline existing debt, block new violations, then ratchet the baseline downward as affected code is touched.

An intentional exception is recorded at the site, with its reason, in a form the linter verifies — an exception nobody can find is drift with a head start. A reasonless or stale exception is itself a violation.

## Design workflow

For substantial work:

1. Frame the user and job.
2. Classify the surface profile.
3. Inventory reachable states and input methods.
4. Inspect the project profile, registry, canonical specimens, and comparable production screens.
5. Search before creating.
6. Name the closest page pattern.
7. Compare materially different composition hypotheses when the structure is unresolved.
8. Implement the smallest coherent solution.
9. Render realistic sparse, normal, dense, error, and narrow states.
10. Review keyboard, touch, focus, reduced motion, accessibility tree, and performance shape.
11. Run structural, registry, type, contrast, render, interaction, accessibility, and visual checks.
12. Inspect the complete diff and every changed screenshot baseline.
13. Record intentional exceptions, evidence limits, and remaining system gaps.

The workflow is complete only when the public API works from the packed package, the canonical states render at their declared viewports, keyboard and focus behavior remain operable, and the visual change has reviewable evidence.
