# Adoption

1. Install the SDK package and consume its documented exports. This is the primary distribution contract and the path CI verifies.
2. Create `PROJECT_PROFILE.md` from `PROJECT_PROFILE_TEMPLATE.md`.
3. Map project brand values into semantic tokens. Do not fork component code by brand.
4. Install or normalize needed shadcn primitives into the canonical UI owner.
5. Build a development-only `/design-system` route by iterating the specimen manifest in `src/specimens/index.tsx`. See `docs/SPECIMENS.md`.
6. Add gold-standard list, detail, settings, evidence/dashboard, dialog, empty/error, and narrow/touch screens. The shipped specimens cover these; extend them with product-specific screens rather than replacing them.
7. Add Playwright or equivalent screenshot baselines, enumerated from the specimen manifest so every declared state and viewport is covered.
8. Make registry search mandatory before UI creation. The SDK ships it: `npm run design:search <words>` and `npm run design:list`.
9. Add `design:check`, `design:registry`, `design:tokens`, and `design:duplicates` to CI, then extend them with project-specific AST/lint rules.
10. Baseline existing debt; block new violations; ratchet downward when touched. `design:check --write-baseline` records current per-file counts in `design-lint.baseline.json`; runs then fail only on new debt and print a ratchet hint when debt shrinks.

## Source-owned mode

A project that deliberately needs to own and modify component source may copy a
released registry item or vendor a tagged SDK version. Treat that as a separate
mode: preserve the MIT and third-party notices, record the source version, keep
one canonical owner in the consuming repository, and adopt the same registry,
contrast, accessibility, and visual gates. Do not mix package imports and copied
versions of the same component.

A mature project should expose a command such as `ui find "filter bar"` or equivalent so agents can discover existing components by purpose, not only by filename. `scripts/design-search.mjs` is the SDK's reference implementation: local, deterministic, and gap-aware.

The design-system route is executable documentation. The registry is machine-readable documentation. `DESIGN.md` is normative judgment. Screenshot baselines are visual evidence. None of these replaces the others.
