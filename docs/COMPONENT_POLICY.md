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