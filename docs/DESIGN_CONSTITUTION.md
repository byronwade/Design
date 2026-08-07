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

D-001 Pages use an approved pattern or record the missing pattern.
D-002 Primary page actions live in the pattern-owned action region.
D-003 Tables use the approved data-table owner.
D-004 Filters use the approved filtering owner.
D-005 Page horizontal padding is pattern-owned.
D-006 Product code does not introduce arbitrary visual values.
D-007 Product code does not introduce raw brand/status colors.
D-008 New button/input/overlay variants require system-level justification.
D-009 Icons come from the project-approved icon owner.
D-010 New primitives require explicit design-system work.
D-011 Existing canonical patterns outrank agent interpretation.
D-012 If no approved pattern exists, stop and identify the gap rather than silently inventing one.

The goal is not to eliminate creativity. It is to move creativity to the correct layer: system design, new pattern design, and product-specific composition decisions happen deliberately and become reusable truth.