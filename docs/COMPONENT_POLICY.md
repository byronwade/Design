# Component Policy

shadcn-compatible components are the default primitive substrate.

Before adding a component:

1. Search `registry.json` by purpose and behavior.
2. Search the consuming repository for semantic equivalents and near-duplicates.
3. Check the current shadcn catalog for an accessible primitive base.
4. Check installed dependencies before adding a new library.
5. Choose reuse → configure → extend → extract → create.

A local wrapper is not justified merely because spacing, color, or one label differs. Stable presentation becomes an owned variant or recipe. Domain workflow stays out of generic primitives.

New primitives require design-system review because they expand the vocabulary every future agent can use.

When importing from shadcn, normalize the primitive once into project tokens, focus/disabled/error states, motion, accessibility, and responsive behavior. Product pages consume that owner rather than copying generated source into multiple apps.

Complex accessible infrastructure such as dialogs, menus, comboboxes, popovers, and selection controls should use established primitive behavior rather than hand-rolled approximations.

## The current vocabulary

`registry.json` is the authoritative list. It also records **gaps** — primitives the system knowingly does not own yet, such as a combobox, a command menu, and a toast. A gap is not an invitation: needing one is a design-system task, not a feature-level improvisation (D-006, D-012).

Two distinctions the registry encodes and agents keep collapsing:

- `Select` is a listbox. It does not accept typed values. A searchable, free-entry control is a combobox and does not exist yet.
- `Switch` applies immediately; `Checkbox` stages a change until submit. Choosing by appearance rather than by commit behavior is a correctness bug, not a style preference.

New files under `src/components`, `src/patterns`, and `src/specimens` fail `npm run design:registry` until they are registered, so creation is visible by construction (UI007).