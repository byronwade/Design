# Component Policy

shadcn-compatible components are the default primitive substrate.

Before adding a component:

1. Search `registry.json` by purpose and behavior: `npm run design:search <words>` ranks components, patterns, specimens, and recorded gaps; `npm run design:list` prints the whole vocabulary.
2. Search the consuming repository for semantic equivalents and near-duplicates. `npm run design:duplicates` senses the mechanical part (UI008): duplicate owners fail, near-duplicates and renaming wrappers are reported for review.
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

## Choosing what the shared layer owns

The reliable signal is not a wishlist of component names. It is the set of blocks the canonical specimens had to write inline.

A specimen is built only from registered pieces. Anything it defines locally is therefore a concept the system does not own yet, and the local helpers are a standing audit of the gap:

```bash
grep -n "^function " src/specimens/*.tsx | grep -v export
```

Read the results against three questions:

1. **Is it the same concept written more than once?** Two copies is evidence. One use is a hypothesis.
2. **Does the duplication drift?** When the copies differ in ways nobody chose — one wires an `aria-describedby` and the others forget — the concept is being re-derived rather than reused, and that gets worse with every copy.
3. **Would owning it make the correct version the easy one?** `ComparisonScale` takes amounts and derives the scale, so a caller cannot accidentally normalize each bar against itself. That is worth more than the lines it saves.

Not every repeated shape qualifies. The specimens each define a loading skeleton and those look similar, but a table skeleton and a form skeleton hold different shapes; merging them would satisfy DRY and serve nothing. Incidental similarity is not a shared concept.

The opposite error costs more. A shared component that owns decisions no product has driven — how filters clear, how a table sorts — is worse than a recorded gap, because features contort themselves to fit it and the wrong abstraction is far harder to remove than to add. When the design is genuinely unresolved, record the gap with the reason and let a real requirement settle it.