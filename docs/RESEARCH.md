# Research Basis

Research explains decisions; it does not silently override `DESIGN.md`.

## Vercel

Vercel's Web Interface Guidelines are unusually concrete: keyboard operation everywhere, visible focus, 24px minimum hit targets with 44px mobile targets, intrinsic layout over JavaScript measurement, all states designed, inline help before tooltips, stable skeletons, semantic HTML before ARIA, tabular numbers, locale-aware formatting, layered shadows, crisp borders, nested radii, and concise action-oriented copy.

Vercel's design-engineering writing emphasizes polished interactions, no dropped frames, cross-browser consistency, accessibility, and iterating toward greatness rather than waiting for perfection. Their work on AI-powered prototyping argues that models need the complete design-system context: tokens, patterns, structure, motion, tone, and brand. Their 2026 product-design agent work inventories reachable states and routes agents to focused references rather than dumping generic guidance into every task.

Sources:
- https://vercel.com/design/guidelines
- https://vercel.com/blog/design-engineering-at-vercel
- https://vercel.com/blog/ai-powered-prototyping-with-design-systems
- https://vercel.com/blog/teaching-agents-product-design-at-vercel
- https://vercel.com/geist/introduction

## Linear

Linear is the first preset's primary interaction and visual reference. The
research baseline is dated March 12, 2026, when Linear documented its latest UI
refresh. The SDK targets the publicly observable shell hierarchy, geometry,
density, states, theme behavior, selection model, inspector model, command
surfaces, and restrained motion. It does not ship Linear names, logos, copy,
screenshots, or proprietary assets.

The 2026 refresh makes content the highest-contrast layer while sidebar and
global chrome recede; reduces and redraws icons; uses compact rounded tabs;
removes unnecessary separators; standardizes headers, navigation, and view
controls; and moves default palettes toward warmer, less-saturated neutrals.
The earlier redesign describes an LCH theme generator whose semantic aliases
cover surfaces, text, icons, and controls across light, dark, custom, and
high-contrast output.

Public sources do not disclose a complete production token file. Exact values
in this repository are therefore either measured from public product imagery
or explicitly identified as implementation estimates. A claim of authenticated
pixel identity requires authorized product captures and computed styles. See
[`LINEAR_REFERENCE.md`](./LINEAR_REFERENCE.md) for the evidence matrix,
measurements, keyboard model, and fidelity boundary.

Sources:
- https://linear.app/now/behind-the-latest-design-refresh
- https://linear.app/changelog/2026-03-12-ui-refresh
- https://linear.app/now/how-we-redesigned-the-linear-ui
- https://linear.app/docs/select-issues
- https://linear.app/docs/search

## Cursor

Cursor's Design Mode demonstrates that UI work is spatial and contextual. Element selection, multi-selection, drawing, voice, surrounding layout, and code provenance give agents stronger constraints than prose alone. Rendered context and selected relationships should therefore be first-class design evidence.

Source:
- https://cursor.com/blog/design-mode

## OpenAI

OpenAI describes ChatGPT as optimized to help users make progress rather than maximize attention. ChatGPT apps are designed to fit naturally into conversation and appear when context makes them useful. The system adopts the principle that AI surfaces should reduce work rather than become ornamental destinations. Richer workspaces appear when the job needs editing, comparison, structured interaction, or persistent state.

Sources:
- https://openai.com/index/optimizing-chatgpt/
- https://openai.com/index/introducing-apps-in-chatgpt/

## Shopify Polaris

Polaris is a major source for operational design: action-led layout, tactical depth, forms, filters, resource tables, interaction states, motion as feedback, content patterns, and data visualization. The adoption is conceptual and behavioral; shadcn remains the code base for primitives.

Source:
- https://polaris.shopify.com/

## Emil Kowalski

Emil Kowalski's public design-engineering skills separate animation construction, strict review, codebase auditing, opportunity discovery, prototyping, Apple-style interaction, and library selection. This supports explicit operating modes, a motion rejection gate, cheap-technique-first motion, interruptible direct manipulation, isolated prototypes, and task-first dependency selection.

Source:
- https://emilkowal.ski/skill

## Apple

Apple's HIG reinforces familiar behavior, sufficiently sized controls, cognitive simplicity, platform conventions, direct manipulation, and reducing automatic/repetitive movement when Reduce Motion is enabled.

Sources:
- https://developer.apple.com/design/human-interface-guidelines/accessibility
- https://developer.apple.com/design/human-interface-guidelines/motion

## W3C

WCAG 2.2 formalizes visible/non-obscured focus, dragging alternatives, target sizing, semantic labeling, and robust keyboard access. These are baseline constraints, not optional polish.

Source:
- https://www.w3.org/TR/WCAG22/

## shadcn

shadcn's source-owned component model is valuable for an AI design SDK because projects own the implementation instead of depending on opaque styling. The design system therefore uses shadcn-compatible components as a primitive substrate while keeping tokens and design judgment under project control.

Source:
- https://ui.shadcn.com/

## Foundational research

The system also draws on cognitive-load research, Hick-Hyman choice-reaction findings, Fitts's law for target acquisition, and Cleveland/McGill graphical-perception research. These reinforce reduction of irrelevant processing, careful choice architecture, comfortable targets, and honest common-scale quantitative comparisons.

The presence of a research result does not justify blindly hiding information, enlarging everything, or choosing one chart form universally. Apply research to the actual user job.
