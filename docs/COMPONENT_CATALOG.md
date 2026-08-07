# Component catalog

The catalog is executable policy, not a gallery of disconnected widgets. Product code should assemble these owners before inventing local UI.

## Primitive layer

`Button`, `Input`, `Textarea`, `Select`, `Checkbox`, `Label`/`Field`, `Badge`, `Card`, `Separator`, `Skeleton`, and `Table` establish semantics, tokens, focus behavior, states, and geometry. shadcn-compatible primitives remain the base strategy; complex overlays and composite widgets should be generated from shadcn and then normalized to this contract rather than hand-built.

## Component layer

`SearchField`, `PageHeader`, `FilterBar`, `EmptyState`, `StatStrip`, and `Inspector` encode repeated product relationships. A component belongs here only when it owns a stable responsibility and is useful across more than one page pattern.

## Pattern layer

`PageShell`, `ListPage`, `DetailPage`, and `SettingsPage` own page topology. Product pages fill their slots. They do not reproduce their spacing, headers, inspectors, or work-region geometry locally.

## Promotion rule

A local implementation may be promoted only after semantic reuse is demonstrated. Similar markup alone is not sufficient. When promotion happens, migrate current callers in the same change and delete the competing path.

## Missing primitive rule

If a task needs a dialog, popover, combobox, command menu, tooltip, dropdown, tabs, calendar, or other interaction-heavy primitive that is not yet canonical, add the corresponding shadcn primitive as explicit design-system work first. Do not improvise an accessibility-sensitive widget inside a product page.
