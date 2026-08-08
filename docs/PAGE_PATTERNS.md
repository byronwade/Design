# Page Patterns

Choose structure from the user's job, not from a generic dashboard template.

A pattern with an owner is a component you compose. A pattern without one is a gap: name it and report it rather than inventing a page-local composition (D-012).

| Pattern | Owner | Canonical specimen |
| --- | --- | --- |
| Resource index | `ListPage` | `work-orders-index` |
| Record workspace | `DetailPage` | `work-order-detail` |
| Settings workbench | `SettingsPage` | `dispatch-settings` |
| Analytics / evidence | `EvidencePage` | `revenue-evidence` |
| Guided flow | `GuidedFlow` | `technician-checkin` |
| Communication inbox | — gap | — |
| Dispatch / timeline | — gap | — |
| Showcase page | — gap, and deliberately so | — |

## Resource Index
Command/search/filter region + dense list/table + selection/bulk state + optional inspector. The work surface dominates; summary metrics are subordinate. Bulk actions appear in a visible bar while rows are selected — never only in a hover menu.

## Record Workspace
Identity + status + primary action + core work/history + contextual inspector. Keep location stable while the selected record changes. Destructive actions are separated from the primary action and confirmed with their consequence stated.

## Settings Workbench
Local navigation + focused forms + inline explanation + save/test/disconnect near affected settings. Each section is independently saveable. Immediate settings say they are immediate. Avoid giant undifferentiated forms.

## Analytics / Evidence
Question/timeframe + decisive answer + comparison on a common scale + drill-down + exact table + assumptions. Every metric has context, basis, and period.

## Communication Inbox
Queues/folders + conversation + contextual record + composer. Preserve conversation while secondary context changes. No pattern component yet.

## Dispatch / Timeline
Stable semantic pane + temporal/spatial work canvas + inspector. Preserve horizontal scrolling when time/space is inherently horizontal. No pattern component yet.

## Guided Flow
One clear task per step with progress, validation, recovery, and explicit completion. Touch-sized targets, not workbench density.

## Evidence Page
Claim/question + decisive proof + assumptions/caveats + exact audit path. Support executive and audit reading speeds. Shares the `EvidencePage` owner with the analytics pattern.

## Showcase Page
Product-specific narrative geometry. No mandatory centered hero/card-grid template, and no pattern component — a showcase page that could be generated from a pattern is usually the wrong showcase page. Every page has an evidence-bearing organizing move that belongs to its subject.

Canonical examples live in `src/specimens` and in the consuming application's `/design-system` route, with realistic data and screenshot baselines. See `docs/SPECIMENS.md`.
