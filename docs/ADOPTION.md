# Adoption

1. Add the SDK to the project as a package, subtree, template, or copied baseline.
2. Create `PROJECT_PROFILE.md` from `PROJECT_PROFILE_TEMPLATE.md`.
3. Map project brand values into semantic tokens. Do not fork component code by brand.
4. Install or normalize needed shadcn primitives into the canonical UI owner.
5. Build a development-only `/design-system` route by iterating the specimen manifest in `src/specimens/index.tsx`. See `docs/SPECIMENS.md`.
6. Add gold-standard list, detail, settings, evidence/dashboard, dialog, empty/error, and narrow/touch screens. The shipped specimens cover these; extend them with product-specific screens rather than replacing them.
7. Add Playwright or equivalent screenshot baselines, enumerated from the specimen manifest so every declared state and viewport is covered.
8. Make registry search mandatory before UI creation.
9. Add `design:check` and `design:registry` to CI, then extend them with project-specific AST/lint rules.
10. Baseline existing debt; block new violations; ratchet downward when touched.

A mature project should expose a command such as `ui find "filter bar"` or equivalent so agents can discover existing components by purpose, not only by filename.

The design-system route is executable documentation. The registry is machine-readable documentation. `DESIGN.md` is normative judgment. Screenshot baselines are visual evidence. None of these replaces the others.