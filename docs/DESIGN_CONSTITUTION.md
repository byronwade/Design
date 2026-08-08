# Design Constitution

The design system is legislative. Product code fills approved structures; it does not reinterpret the visual language on every task.

## Authority levels

1. Tokens — color, type, spacing, shape, elevation, motion.
2. Primitives — button, input, table, tabs, dialog, menu, selection controls.
3. Components — filter bar, search, data table, empty state, metric, activity feed.
4. Patterns — list, detail, settings, dashboard, inspector, wizard, inbox, timeline.
5. Product pages — customers, invoices, projects, inventory, billing, etc.

Level 5 normally consumes Levels 1–4. Changes to lower levels are explicit system work.

## Laws

The canonical, stable `D-001` through `D-012` law catalog lives in the
**Constitution** section of [`DESIGN.md`](../DESIGN.md). This document does not
restate those identifiers: duplicated law lists previously assigned different
meanings to the same IDs and created a competing source of truth (UI015).

In practice: use an approved pattern, let patterns own page geometry and action
regions, consume semantic tokens and approved primitives, search the registry
before creating, keep critical actions visible, cover material states, and
record a system gap when the vocabulary is genuinely missing.

The goal is not to eliminate creativity. It is to move creativity to the correct layer: system design, new pattern design, and product-specific composition decisions happen deliberately and become reusable truth.
