"use client";

import * as React from "react";
import {
  Bell,
  CheckCircle2,
  ChevronDown,
  Circle,
  CircleDashed,
  CircleDotDashed,
  Filter,
  Inbox,
  LayoutList,
  MoreHorizontal,
  PanelLeft,
  Plus,
  RotateCw,
  Search,
  Settings,
  SignalHigh,
  SlidersHorizontal,
  Sparkles,
  UserRound,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import {
  AppSidebar,
  AppSidebarFooter,
  AppSidebarHeader,
  AppSidebarItem,
  AppSidebarLink,
  AppSidebarLinkLabel,
  AppSidebarLinkMeta,
  AppSidebarList,
  AppSidebarNav,
  AppSidebarSection,
  AppSidebarSectionLabel,
} from "../components/app-sidebar";
import { EmptyState } from "../components/empty-state";
import { Property, PropertyList } from "../components/property-list";
import {
  ResourceRow,
  ResourceRowActions,
  ResourceRowContent,
  ResourceRowLeading,
  ResourceRowLink,
  ResourceRowMetadata,
  ResourceRowSelection,
} from "../components/resource-row";
import { SearchField } from "../components/search-field";
import { Alert } from "../components/ui/alert";
import { Badge } from "../components/ui/badge";
import { Button, IconButton } from "../components/ui/button";
import { Checkbox } from "../components/ui/checkbox";
import { Skeleton } from "../components/ui/skeleton";
import {
  Sheet,
  SheetBody,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../components/ui/sheet";
import {
  ViewToolbar,
  ViewToolbarActions,
  ViewToolbarContext,
  ViewToolbarLeading,
  ViewToolbarSecondary,
  ViewToolbarSeparator,
  ViewToolbarTitle,
} from "../components/view-toolbar";
import { AppShell } from "../patterns/app-shell";
import type { SpecimenState } from "./types";

type WorkItemStatus = "triage" | "backlog" | "started" | "completed";
type WorkItemPriority = "urgent" | "high" | "medium" | "low";

interface WorkItem {
  id: string;
  title: string;
  description: string;
  status: WorkItemStatus;
  statusLabel: string;
  priority: WorkItemPriority;
  assignee: string;
  project: string;
  updated: string;
}

const workItems: WorkItem[] = [
  {
    id: "OPS-421",
    title: "Preserve filters when switching between saved views",
    description: "Navigation reliability",
    status: "started",
    statusLabel: "In progress",
    priority: "high",
    assignee: "AK",
    project: "Workspace quality",
    updated: "12m",
  },
  {
    id: "OPS-418",
    title: "Add keyboard range selection to the resource index",
    description: "Selection and bulk actions",
    status: "started",
    statusLabel: "In progress",
    priority: "urgent",
    assignee: "MW",
    project: "Command surfaces",
    updated: "34m",
  },
  {
    id: "OPS-414",
    title: "Inspector should retain scroll position per record",
    description: "Split view",
    status: "triage",
    statusLabel: "Triage",
    priority: "medium",
    assignee: "JR",
    project: "Workspace quality",
    updated: "1h",
  },
  {
    id: "OPS-409",
    title: "Announce async command completion without moving focus",
    description: "Accessibility",
    status: "backlog",
    statusLabel: "Backlog",
    priority: "high",
    assignee: "SL",
    project: "Command surfaces",
    updated: "3h",
  },
  {
    id: "OPS-403",
    title: "Unify compact row geometry across search and inbox views",
    description: "Design system",
    status: "completed",
    statusLabel: "Completed",
    priority: "low",
    assignee: "AK",
    project: "Precision workbench",
    updated: "1d",
  },
  {
    id: "OPS-397",
    title: "Prevent a stale inspector after permission changes",
    description: "Permissions and recovery",
    status: "backlog",
    statusLabel: "Backlog",
    priority: "medium",
    assignee: "MW",
    project: "Workspace quality",
    updated: "2d",
  },
];

const statusIcon: Record<WorkItemStatus, LucideIcon> = {
  triage: CircleDotDashed,
  backlog: CircleDashed,
  started: Circle,
  completed: CheckCircle2,
};

function denseWorkItems(): WorkItem[] {
  return [
    ...workItems,
    ...workItems.map((item, index) => ({
      ...item,
      id: `OPS-${389 - index}`,
      title: `${item.title} — second workspace`,
      updated: `${index + 3}d`,
    })),
  ];
}

function Sidebar() {
  return (
    <AppSidebar aria-label="Northstar workspace">
      <AppSidebarHeader>
        <span
          aria-hidden
          className="flex size-6 items-center justify-center rounded-[var(--ds-radius-control)] bg-[var(--ds-accent)] text-xs font-semibold text-[var(--ds-accent-fg)]"
        >
          N
        </span>
        <span className="min-w-0 flex-1 truncate text-sm font-semibold">Northstar</span>
        <IconButton label="Workspace settings" variant="ghost">
          <ChevronDown aria-hidden />
        </IconButton>
      </AppSidebarHeader>

      <AppSidebarNav>
        <AppSidebarList>
          <SidebarLink icon={Inbox} label="Inbox" meta="4" />
          <SidebarLink icon={Search} label="Search" meta="/" />
          <SidebarLink icon={Sparkles} label="My work" />
        </AppSidebarList>

        <AppSidebarSection aria-labelledby="northstar-team-label">
          <AppSidebarSectionLabel id="northstar-team-label">Operations</AppSidebarSectionLabel>
          <AppSidebarList>
            <SidebarLink icon={CircleDashed} label="Issues" current meta="26" />
            <SidebarLink icon={LayoutList} label="Views" />
            <SidebarLink icon={SlidersHorizontal} label="Projects" />
          </AppSidebarList>
        </AppSidebarSection>

        <AppSidebarSection aria-labelledby="northstar-space-label">
          <AppSidebarSectionLabel id="northstar-space-label">Workspace</AppSidebarSectionLabel>
          <AppSidebarList>
            <SidebarLink icon={Bell} label="Activity" />
            <SidebarLink icon={Settings} label="Settings" />
          </AppSidebarList>
        </AppSidebarSection>
      </AppSidebarNav>

      <AppSidebarFooter>
        <AppSidebarList>
          <SidebarLink icon={UserRound} label="Alex Kim" meta="AK" />
        </AppSidebarList>
      </AppSidebarFooter>
    </AppSidebar>
  );
}

function SidebarLink({
  icon: Icon,
  label,
  meta,
  current = false,
}: {
  icon: LucideIcon;
  label: string;
  meta?: string;
  current?: boolean;
}) {
  return (
    <AppSidebarItem>
      <AppSidebarLink href={`#${label.toLowerCase().replaceAll(" ", "-")}`} current={current}>
        <Icon aria-hidden />
        <AppSidebarLinkLabel>{label}</AppSidebarLinkLabel>
        {meta && <AppSidebarLinkMeta>{meta}</AppSidebarLinkMeta>}
      </AppSidebarLink>
    </AppSidebarItem>
  );
}

function MobileNavigation() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <IconButton label="Open workspace navigation" variant="ghost">
          <PanelLeft aria-hidden />
        </IconButton>
      </SheetTrigger>
      <SheetContent side="left">
        <SheetHeader className="sr-only">
          <SheetTitle>Workspace navigation</SheetTitle>
          <SheetDescription>Navigate the Northstar workspace.</SheetDescription>
        </SheetHeader>
        <SheetBody className="min-h-0 p-0">
          <Sidebar />
        </SheetBody>
      </SheetContent>
    </Sheet>
  );
}

/**
 * Canonical precision workbench.
 *
 * This is the current Linear-inspired north star: dim persistent chrome,
 * compact location and view bars, a row-first work surface, real link and
 * selection semantics, and an inspector that is supporting context rather
 * than the dominant page.
 */
export function PrecisionWorkbenchSpecimen({ state = "default" }: { state?: SpecimenState }) {
  const rows = state === "dense" ? denseWorkItems() : workItems;
  const [activeId, setActiveId] = React.useState(workItems[0].id);
  const [selectedIds, setSelectedIds] = React.useState<string[]>([]);
  const active = rows.find((item) => item.id === activeId) ?? rows[0];
  const dataState = state === "default" || state === "dense";

  function toggleSelected(id: string) {
    setSelectedIds((current) =>
      current.includes(id) ? current.filter((entry) => entry !== id) : [...current, id],
    );
  }

  return (
    <AppShell
      sidebar={<Sidebar />}
      mobileNavigation={<MobileNavigation />}
      header={
        <ViewToolbar>
          <ViewToolbarLeading>
            <ViewToolbarContext>
              <span className="hidden text-[var(--ds-muted)] sm:inline">Operations</span>
              <span aria-hidden className="hidden text-[var(--ds-quiet)] sm:inline">
                /
              </span>
            </ViewToolbarContext>
            <ViewToolbarTitle>Issues</ViewToolbarTitle>
          </ViewToolbarLeading>
          <ViewToolbarActions>
            <IconButton label="View notifications" variant="ghost">
              <Bell aria-hidden />
            </IconButton>
            <Button size="sm" variant="primary">
              <Plus aria-hidden />
              New issue
            </Button>
          </ViewToolbarActions>
        </ViewToolbar>
      }
      inspector={dataState && active ? <IssueInspector issue={active} /> : undefined}
      inspectorLabel={active ? `Details for ${active.id}` : "Issue details"}
    >
      <ViewToolbarSecondary>
        <SearchField
          label="Search issues"
          placeholder="Search issues…"
          defaultValue={state === "no-results" ? "payment webhook regression" : undefined}
          className="w-full sm:w-64"
        />
        <ViewToolbarSeparator className="hidden sm:block" />
        <Button size="sm" variant="ghost">
          <Filter aria-hidden />
          Filter
        </Button>
        <Button size="sm" variant="ghost">
          <SignalHigh aria-hidden />
          Priority
        </Button>
        <div className="ml-auto flex items-center gap-[var(--ds-space-1)]">
          <IconButton label="Display options" variant="ghost">
            <SlidersHorizontal aria-hidden />
          </IconButton>
          <IconButton label="More view actions" variant="ghost">
            <MoreHorizontal aria-hidden />
          </IconButton>
        </div>
      </ViewToolbarSecondary>

      {selectedIds.length > 0 && (
        <div className="flex min-h-[var(--ds-control-lg)] flex-wrap items-center gap-[var(--ds-space-2)] border-b border-[var(--ds-border)] bg-[var(--ds-selected)] px-[var(--ds-space-3)] py-[var(--ds-space-1)] text-sm">
          <span className="font-medium tabular-nums">{selectedIds.length} selected</span>
          <Button size="sm" variant="secondary">Assign</Button>
          <Button size="sm" variant="secondary">Change status</Button>
          <Button size="sm" variant="ghost" className="ml-auto" onClick={() => setSelectedIds([])}>
            Clear
          </Button>
        </div>
      )}

      {state === "loading" && <WorkbenchLoading />}

      {state === "error" && (
        <div className="p-[var(--ds-space-4)]">
          <Alert
            tone="danger"
            title="Issues could not be loaded"
            action={
              <Button size="sm" variant="secondary">
                <RotateCw aria-hidden />
                Retry
              </Button>
            }
          >
            The workspace service did not respond. Your view and filters are preserved.
          </Alert>
        </div>
      )}

      {state === "empty" && (
        <EmptyState
          reason="first-run"
          icon={<CircleDashed />}
          title="No issues in Operations"
          description="Create the first issue or move existing work into this team."
          action={
            <Button variant="primary">
              <Plus aria-hidden />
              Create issue
            </Button>
          }
        />
      )}

      {state === "no-results" && (
        <EmptyState
          reason="no-results"
          icon={<Search />}
          title="No issues match this search"
          description="No issue matches “payment webhook regression” in the current view."
          action={<Button variant="secondary">Clear search</Button>}
        />
      )}

      {dataState && (
        <section aria-labelledby="active-issues-title" className="min-w-0">
          <div className="flex min-h-[var(--ds-row-compact)] items-center gap-[var(--ds-space-2)] px-[var(--ds-space-3)] text-xs text-[var(--ds-muted)]">
            <Circle aria-hidden className="size-[var(--ds-icon-sm)]" />
            <h2 id="active-issues-title" className="font-medium">Active</h2>
            <span className="tabular-nums">{rows.length}</span>
          </div>

          <div>
            {rows.map((issue) => {
              const StatusIcon = statusIcon[issue.status];
              const checked = selectedIds.includes(issue.id);
              return (
                <ResourceRow
                  key={issue.id}
                  density={state === "dense" ? "compact" : "comfortable"}
                  selected={active?.id === issue.id || checked}
                >
                  <ResourceRowSelection>
                    <Checkbox
                      aria-label={`Select ${issue.id}: ${issue.title}`}
                      checked={checked}
                      onCheckedChange={() => toggleSelected(issue.id)}
                    />
                  </ResourceRowSelection>
                  <ResourceRowLeading>
                    <StatusIcon
                      aria-hidden
                      className={issue.status === "completed" ? "text-[var(--ds-success)]" : "text-[var(--ds-muted)]"}
                    />
                    <ResourceRowContent>
                      <div className="flex min-w-0 items-center gap-[var(--ds-space-2)]">
                        <span className="shrink-0 font-[family-name:var(--ds-font-mono)] text-xs text-[var(--ds-muted)]">
                          {issue.id}
                        </span>
                        <ResourceRowLink href={`#${issue.id}`} onClick={() => setActiveId(issue.id)}>
                          {issue.title}
                        </ResourceRowLink>
                      </div>
                    </ResourceRowContent>
                  </ResourceRowLeading>
                  <ResourceRowMetadata>
                    <span className="flex items-center gap-[var(--ds-space-1)]">
                      {issue.priority === "urgent" && <SignalHigh aria-hidden />}
                      {issue.priority}
                    </span>
                    <span
                      aria-label={`Assigned to ${issue.assignee}`}
                      className="flex size-5 items-center justify-center rounded-[var(--ds-radius-pill)] bg-[var(--ds-surface-subtle)] text-[length:var(--ds-type-caption-size)] font-medium text-[var(--ds-fg)]"
                    >
                      {issue.assignee}
                    </span>
                    <span className="w-6 text-right tabular-nums">{issue.updated}</span>
                  </ResourceRowMetadata>
                  <ResourceRowActions>
                    <IconButton label={`More actions for ${issue.id}`} variant="ghost">
                      <MoreHorizontal aria-hidden />
                    </IconButton>
                  </ResourceRowActions>
                </ResourceRow>
              );
            })}
          </div>
        </section>
      )}
    </AppShell>
  );
}

function IssueInspector({ issue }: { issue: WorkItem }) {
  return (
    <div className="min-w-0 p-[var(--ds-space-5)] text-sm">
      <div className="flex items-start gap-[var(--ds-space-2)]">
        <div className="min-w-0 flex-1">
          <p className="font-[family-name:var(--ds-font-mono)] text-xs text-[var(--ds-muted)]">
            {issue.id}
          </p>
          <h2 className="mt-[var(--ds-space-2)] font-[family-name:var(--ds-font-display)] text-[length:var(--ds-type-title-size)] leading-[var(--ds-type-title-line)] font-semibold tracking-tight">
            {issue.title}
          </h2>
        </div>
        <IconButton label={`More actions for ${issue.id}`} variant="ghost">
          <MoreHorizontal aria-hidden />
        </IconButton>
      </div>

      <div className="mt-[var(--ds-space-5)] rounded-[var(--ds-radius-surface)] border border-[var(--ds-border)] bg-[var(--ds-surface)] p-[var(--ds-space-3)]">
        <p className="mb-[var(--ds-space-3)] text-xs font-medium text-[var(--ds-muted)]">Properties</p>
        <PropertyList>
          <Property label="Status" value={issue.statusLabel} />
          <Property label="Priority" value={issue.priority} />
          <Property label="Assignee" value={issue.assignee} />
          <Property label="Project" value={issue.project} />
          <Property label="Area" value={issue.description} />
        </PropertyList>
      </div>

      <div className="mt-[var(--ds-space-5)]">
        <p className="text-xs font-medium text-[var(--ds-muted)]">Activity</p>
        <p className="mt-[var(--ds-space-2)] leading-relaxed text-[var(--ds-muted)]">
          Alex moved this issue to {issue.statusLabel.toLowerCase()} and linked it to {issue.project}.
        </p>
      </div>

      <div className="mt-[var(--ds-space-5)] flex flex-wrap gap-[var(--ds-space-2)]">
        <Badge tone="accent">{issue.statusLabel}</Badge>
        <Badge>{issue.priority} priority</Badge>
      </div>
    </div>
  );
}

function WorkbenchLoading() {
  return (
    <div aria-busy="true">
      <p className="sr-only">Loading issues</p>
      <div className="flex min-h-[var(--ds-row-compact)] items-center px-[var(--ds-space-3)]">
        <Skeleton className="h-3 w-20" />
      </div>
      {Array.from({ length: 8 }, (_, index) => (
        <ResourceRow key={index}>
          <ResourceRowSelection><Skeleton className="size-4" /></ResourceRowSelection>
          <ResourceRowLeading>
            <Skeleton className="size-4" />
            <ResourceRowContent className="space-y-[var(--ds-space-2)]">
              <Skeleton className="h-3 w-72 max-w-full" />
              <Skeleton className="h-2 w-44 max-w-full" />
            </ResourceRowContent>
          </ResourceRowLeading>
          <ResourceRowMetadata><Skeleton className="h-3 w-24" /></ResourceRowMetadata>
          <ResourceRowActions><Skeleton className="size-6" /></ResourceRowActions>
        </ResourceRow>
      ))}
    </div>
  );
}
