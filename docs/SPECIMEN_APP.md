# Canonical specimen application

A mature adoption should expose a real `/design-system` route or equivalent internal application generated from production components.

Recommended routes:

- `/design-system/foundations`
- `/design-system/actions`
- `/design-system/forms`
- `/design-system/navigation`
- `/design-system/overlays`
- `/design-system/tables`
- `/design-system/filters`
- `/design-system/feedback`
- `/design-system/list-page`
- `/design-system/detail-page`
- `/design-system/settings-page`
- `/design-system/dashboard`
- `/design-system/mobile`

Specimens use realistic data and production components. Toy examples are insufficient for patterns. Each canonical page should demonstrate normal, sparse, dense, loading, empty, error, and narrow-screen behavior where applicable.

Pair important specimens with approved screenshot baselines and Playwright assertions. Agents must identify the closest specimen before implementing a new product page. If no specimen or pattern applies, treat that as design-system work rather than silently inventing a new language.
