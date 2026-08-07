# Design

A universal design SDK for AI-assisted product development.

This repository exists to make design mechanically consistent across projects. Agents assemble approved tokens, shadcn-based primitives, shared components, page patterns, and canonical examples before inventing UI.

## Authority

1. `DESIGN.md` — design constitution and judgment.
2. `PROJECT_PROFILE_TEMPLATE.md` — per-project brand, stack, ownership, commands, and exceptions.
3. `src/styles/tokens.css` — portable semantic token baseline.
4. `src/components/ui/*` — shadcn-based primitives.
5. `src/patterns/*` — approved page composition.
6. `registry.json` — machine-readable discovery.
7. `docs/*` — focused writing, interaction, accessibility, and research guidance.
8. `AGENTS.md` — AI operating protocol.

## Core rule

**Agents assemble before they design.** Search the registry, inspect the nearest canonical pattern, then use the reuse ladder: reuse → configure → extend → extract → create. If the system is missing a required primitive or pattern, identify the gap instead of silently inventing a competing one.

## Adoption

Copy or package this SDK into a project. Create `PROJECT_PROFILE.md` from the template. Map the semantic tokens to the project's brand. Add canonical specimens under a development-only `/design-system` route. Protect those specimens with visual regression tests. Run `npm run design:check` and `npm run design:registry` in CI.

The component source assumes React, Tailwind CSS, and shadcn-compatible primitives. The design constitution itself is framework-agnostic.