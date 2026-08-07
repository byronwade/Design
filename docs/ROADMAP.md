# Design SDK roadmap

The repository should become an executable design language rather than an increasingly large prompt.

## Phase 1 — foundation

Status: active. Establish design constitution, agent governance, project profile, semantic tokens, registry, first shadcn-based primitives, page patterns, research, and basic static checks.

## Phase 2 — primitive completeness

Add canonical shadcn-backed overlay and composite primitives: Dialog, AlertDialog, Sheet, Popover, DropdownMenu, Tooltip, Tabs, Command, Combobox, Calendar/DatePicker, RadioGroup, Switch, Slider, Toast, ScrollArea, Collapsible, Accordion, Pagination, Breadcrumb, and responsive navigation.

Every primitive needs documented states, keyboard behavior, reduced-motion behavior, and registry ownership.

## Phase 3 — operational components

Build SearchField, FilterBar, SavedViews, BulkActionBar, DataTable, PaginationControls, PageHeader, RecordHeader, Status, EmptyState, ErrorState, StatStrip, ActivityTimeline, Inspector, FormSection, CommandBar, and responsive action patterns.

## Phase 4 — page patterns

Build and validate Resource Index, Record Workspace, Settings, Dashboard, Split View, Inbox, Board, Ledger, Wizard, Auth, Guided Flow, Evidence/Report, and Showcase patterns.

## Phase 5 — specimen application

Ship the canonical `/design-system` application using realistic content and all meaningful states. This becomes the fastest human and agent discovery surface.

## Phase 6 — mechanical enforcement

Upgrade static checks to AST-aware rules, registry/source reconciliation, dependency boundaries, duplicate detection, accessibility automation, visual regression, responsive screenshots, and performance budgets.

## Phase 7 — distribution

Provide a deterministic installer or registry that can apply the governance files, selected components, patterns, scripts, and project-profile template to a consuming repository without creating a second source of truth.

## Definition of maturity

Five independent agents given the same product-page requirement should converge on essentially the same structure because the system determines the design vocabulary, not because the prompt describes a visual mood particularly well.
