# Enforcement roadmap

The system should move objective design decisions out of prose and into deterministic sensors.

## Current rule families

- `UI001` arbitrary visual value outside token owners
- `UI002` unauthorized color or semantic misuse
- `UI003` unauthorized spacing or control dimension
- `UI004` unauthorized radius or shadow
- `UI005` raw interactive element where an approved primitive exists
- `UI006` unapproved icon source
- `UI007` component creation without registry ownership
- `UI008` duplicate or near-duplicate component candidate
- `UI009` route bypasses applicable shell or pattern
- `UI010` hardcoded typography outside type owners
- `UI011` hardcoded z-index outside overlay infrastructure
- `UI012` critical action exists only through hidden interaction
- `UI013` missing accessible name or focus behavior
- `UI014` motion bypasses tokens or reduced-motion behavior
- `UI015` competing source of design truth

## Ratchet strategy

Do not introduce a noisy gate against historical debt. Establish a baseline, block new violations, and reduce the baseline whenever affected code is touched.

## Implementation priority

1. AST-based raw interactive-element and arbitrary-value detection.
2. Import-boundary enforcement for component ownership.
3. Registry validation against source files and exported variants.
4. Duplicate and near-duplicate detection across applications.
5. Accessibility tests for canonical primitives and patterns.
6. Playwright screenshot baselines for canonical pages and responsive states.
7. Bundle and interaction-performance budgets for shared UI.

A rule is successful when its message identifies the violation, canonical replacement, and remediation path with low false-positive noise.
