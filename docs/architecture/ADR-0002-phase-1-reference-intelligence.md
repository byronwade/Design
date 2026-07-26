# ADR-0002: Phase 1 reference intelligence and gap workflow

## Assessment

The retained architecture is correct: consuming projects author one `DESIGN.md`, optionally add approved media under `design/references/`, and rely on generated adapters, packets, checks, and receipts. shadcn/ui remains an optional reference adapter, not a package requirement or design authority. The public site should remain Home, Contracts, Contract Detail, and Docs.

The main gap was that visual references and system learning existed mostly as prose. `design resolve` could list files, but it could not explain why a reference applied to a task. Verification could record evidence, but it did not provide a typed proposal model for turning a mismatch into reviewed future guidance.

## Decision

Phase 1 adds two small modules:

- `src/references.mjs` loads optional project-owned reference manifests, inventories small local reference files, derives DESIGN.md reference policy, and returns a bounded task-specific selection.
- `src/gaps.mjs` records proposed system gaps as receipts without changing authoritative design truth.

## Boundary

Reference manifests are optional and live at `design/references/manifest.json`. Bulk images are not packaged. Gap proposals live under `.design/receipts/gaps/` until a reviewer accepts and manually promotes the change into `DESIGN.md`, a mapping, a recipe, or a Skill.

## Migration Risk

Low. Existing projects with no manifest keep working. Existing `design/references/` media is preserved. The new receipt folder is generated output. No sync path overwrites project-owned identity, mappings, decisions, or references.
