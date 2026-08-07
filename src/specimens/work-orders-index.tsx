"use client";

import * as React from "react";
import { ClipboardList, Columns3, Filter, MoreHorizontal, Plus, RotateCw } from "lucide-react";
import { Alert } from "../components/ui/alert";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Checkbox } from "../components/ui/checkbox";
import { Field, FieldControl, FieldDescription, FieldLabel } from "../components/ui/field";
import { Input } from "../components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "../components/ui/popover";
import {
  Sheet,
  SheetBody,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../components/ui/sheet";
import { Skeleton } from "../components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";
import { EmptyState } from "../components/empty-state";
import { Pagination } from "../components/pagination";
import { SelectableRow } from "../components/selectable-row";
import { SearchField } from "../components/search-field";
import { ListPage } from "../patterns/list-page";
import {
  formatCents,
  priorityLabels,
  statusLabels,
  technicians,
  workOrders,
  type WorkOrder,
  type WorkOrderStatus,
} from "./fixtures";
import type { SpecimenState } from "./types";

/**
 * Mapping a domain status onto a system tone is product work, not system work.
 * The tones are owned by `Badge`; which status is alarming is owned here.
 */
const statusTone: Record<WorkOrderStatus, React.ComponentProps<typeof Badge>["tone"]> = {
  scheduled: "neutral",
  "in-progress": "accent",
  blocked: "warning",
  complete: "success",
  cancelled: "neutral",
};

function denseRows(): WorkOrder[] {
  return [...workOrders, ...workOrders.map((row) => ({ ...row, id: `${row.id}-R` }))];
}

/**
 * Canonical resource index.
 *
 * The table is the page. Search, filters, and the create action share one
 * command region above it, the summary strip stays subordinate to the work,
 * and bulk actions appear in a visible bar the moment a row is selected —
 * never only in a row-hover menu.
 */
export function WorkOrdersIndexSpecimen({ state = "default" }: { state?: SpecimenState }) {
  const rows = state === "dense" ? denseRows() : workOrders;
  const [selected, setSelected] = React.useState<string[]>(["WO-4820", "WO-4819"]);

  const visibleIds = rows.map((row) => row.id);
  const allSelected = selected.length > 0 && selected.length === visibleIds.length;
  const someSelected = selected.length > 0 && !allSelected;

  function toggleRow(id: string) {
    setSelected((current) =>
      current.includes(id) ? current.filter((entry) => entry !== id) : [...current, id],
    );
  }

  const showSelection = selected.length > 0 && (state === "default" || state === "dense");

  return (
    <ListPage
      title="Work orders"
      description="Every job scheduled, in progress, or awaiting invoice."
      actions={
        <>
          <Button variant="secondary">Export</Button>
          <Button variant="primary">
            <Plus aria-hidden />
            New work order
          </Button>
        </>
      }
      summary={
        // Subordinate to the table on purpose: context for the list, not a dashboard.
        <p className="text-sm text-[var(--ds-muted)] tabular-nums">
          <span className="text-[var(--ds-fg)]">148 open</span> · 3 overdue · 5 unassigned ·{" "}
          {formatCents(2841500)} unbilled
        </p>
      }
      command={
        <>
          <SearchField
            label="Search work orders"
            placeholder="Search by number, site, asset, or PO"
            className="w-full sm:w-80"
            defaultValue={state === "no-results" ? "chiller replacement 2019" : ""}
          />
          <Select defaultValue="open">
            <SelectTrigger className="w-40" aria-label="Filter by status">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="open">Open</SelectItem>
              <SelectItem value="scheduled">Scheduled</SelectItem>
              <SelectItem value="in-progress">In progress</SelectItem>
              <SelectItem value="blocked">Blocked</SelectItem>
              <SelectItem value="complete">Complete</SelectItem>
              <SelectItem value="all">All statuses</SelectItem>
            </SelectContent>
          </Select>
          <Select defaultValue="all">
            <SelectTrigger className="w-44" aria-label="Filter by technician">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All technicians</SelectItem>
              <SelectItem value="unassigned">Unassigned</SelectItem>
              {technicians.map((technician) => (
                <SelectItem key={technician} value={technician}>
                  {technician}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {/*
            Filters that do not fit the command region go to an edge panel
            rather than a growing row of controls. The sheet keeps the list
            visible behind it, which matters when the point of filtering is
            to watch the result set change.
          */}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost">
                <Filter aria-hidden />
                More filters
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <SheetHeader>
                <SheetTitle>Filter work orders</SheetTitle>
                <SheetDescription>Applies on top of the search and status filters.</SheetDescription>
              </SheetHeader>
              <SheetBody className="space-y-[var(--ds-space-6)]">
                <fieldset className="min-w-0">
                  <legend className="text-sm font-medium">Priority</legend>
                  <div className="mt-[var(--ds-space-3)] space-y-[var(--ds-space-2)]">
                    <SelectableRow control={<Checkbox defaultChecked />} label="Urgent" />
                    <SelectableRow control={<Checkbox defaultChecked />} label="Standard" />
                    <SelectableRow control={<Checkbox />} label="Low" />
                  </div>
                </fieldset>
                <Field>
                  <FieldLabel>Agreement tier</FieldLabel>
                  <Select defaultValue="any">
                    <FieldControl>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                    </FieldControl>
                    <SelectContent>
                      <SelectItem value="any">Any tier</SelectItem>
                      <SelectItem value="platinum">Platinum</SelectItem>
                      <SelectItem value="standard">Standard</SelectItem>
                      <SelectItem value="none">No agreement</SelectItem>
                    </SelectContent>
                  </Select>
                  <FieldDescription>Filters by the contract in force on the job date.</FieldDescription>
                </Field>
                <Field>
                  <FieldLabel>Purchase order</FieldLabel>
                  <FieldControl>
                    <Input placeholder="PO-99214" />
                  </FieldControl>
                </Field>
              </SheetBody>
              <SheetFooter>
                <Button variant="ghost">Clear all</Button>
                <Button variant="primary">Apply filters</Button>
              </SheetFooter>
            </SheetContent>
          </Sheet>

          {/* Column control is a popover: small, anchored, and non-modal. */}
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="ghost">
                <Columns3 aria-hidden />
                Columns
              </Button>
            </PopoverTrigger>
            <PopoverContent align="end">
              <p className="mb-[var(--ds-space-3)] text-sm font-medium">Visible columns</p>
              <div className="space-y-[var(--ds-space-2)]">
                {["Site and asset", "Status", "Technician", "Window", "Amount"].map((column) => (
                  <SelectableRow key={column} control={<Checkbox defaultChecked />} label={column} />
                ))}
              </div>
            </PopoverContent>
          </Popover>
        </>
      }
      selection={
        showSelection ? (
          <>
            <span className="tabular-nums">{selected.length} selected</span>
            {/* Bulk actions are buttons in a visible bar, not hover-only affordances. */}
            <Button size="sm" variant="secondary">
              Assign technician
            </Button>
            <Button size="sm" variant="secondary">
              Reschedule
            </Button>
            <Button size="sm" variant="secondary">
              Mark invoiced
            </Button>
            <Button
              size="sm"
              variant="ghost"
              className="ml-auto"
              onClick={() => setSelected([])}
            >
              Clear selection
            </Button>
          </>
        ) : undefined
      }
      footer={
        state === "default" || state === "dense" ? (
          <Pagination rangeStart={1} rangeEnd={rows.length} total={148} hasPrevious={false} />
        ) : undefined
      }
    >
      {state === "loading" && <WorkOrdersLoading />}

      {state === "error" && (
        <div className="p-[var(--ds-space-4)]">
          <Alert
            tone="danger"
            title="Work orders could not be loaded"
            action={
              <Button size="sm" variant="secondary">
                <RotateCw aria-hidden />
                Retry
              </Button>
            }
          >
            The dispatch service did not respond. Your filters are still applied, so retrying
            returns the same view.
          </Alert>
        </div>
      )}

      {state === "empty" && (
        <EmptyState
          reason="first-run"
          icon={<ClipboardList />}
          title="No work orders yet"
          description="Work orders appear here once dispatch schedules a job or a customer request is approved."
          action={
            <Button variant="primary">
              <Plus aria-hidden />
              New work order
            </Button>
          }
        />
      )}

      {state === "no-results" && (
        <EmptyState
          reason="no-results"
          icon={<ClipboardList />}
          title="No work orders match these filters"
          description="No open job matches “chiller replacement 2019” for all technicians."
          action={
            <>
              <Button variant="secondary">Clear filters</Button>
              <Button variant="ghost">Search all statuses</Button>
            </>
          }
        />
      )}

      {(state === "default" || state === "dense") && (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-10">
                <Checkbox
                  aria-label="Select all work orders on this page"
                  checked={allSelected ? true : someSelected ? "indeterminate" : false}
                  onCheckedChange={(value) => setSelected(value === true ? visibleIds : [])}
                />
              </TableHead>
              <TableHead>Work order</TableHead>
              <TableHead>Site and asset</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Technician</TableHead>
              <TableHead>Window</TableHead>
              <TableHead numeric>Amount</TableHead>
              <TableHead className="w-10">
                <span className="sr-only">Row actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((row) => (
              <TableRow key={row.id} selected={selected.includes(row.id)}>
                <TableCell>
                  <Checkbox
                    aria-label={`Select ${row.id}`}
                    checked={selected.includes(row.id)}
                    onCheckedChange={() => toggleRow(row.id)}
                  />
                </TableCell>
                {/* An identifier never wraps — it stops being one identifier. */}
                <TableCell className="whitespace-nowrap">
                  <a
                    href={`#${row.id}`}
                    className="font-medium underline-offset-2 hover:underline"
                  >
                    {row.id}
                  </a>
                  {row.priority !== "standard" && (
                    <span className="ml-[var(--ds-space-2)] text-xs text-[var(--ds-muted)]">
                      {priorityLabels[row.priority]}
                    </span>
                  )}
                </TableCell>
                <TableCell className="max-w-[22rem]">
                  <div className="truncate">{row.site}</div>
                  <div className="truncate text-xs text-[var(--ds-muted)]">{row.asset}</div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-[var(--ds-space-2)]">
                    <Badge tone={statusTone[row.status]}>{statusLabels[row.status]}</Badge>
                    {row.overdue && <Badge tone="danger">Overdue</Badge>}
                  </div>
                </TableCell>
                <TableCell>
                  {row.technician ?? (
                    <span className="text-[var(--ds-muted)]">Unassigned</span>
                  )}
                </TableCell>
                <TableCell className="whitespace-nowrap">{row.window}</TableCell>
                <TableCell numeric>{formatCents(row.amountCents)}</TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        size="icon"
                        variant="ghost"
                        aria-label={`Actions for ${row.id}`}
                        className="size-8"
                      >
                        <MoreHorizontal aria-hidden />
                      </Button>
                    </DropdownMenuTrigger>
                    {/*
                      Accelerators only. Every action here also exists on the
                      work order's detail page, so nothing critical lives
                      exclusively behind this menu.
                    */}
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>Open work order</DropdownMenuItem>
                      <DropdownMenuItem>Assign technician</DropdownMenuItem>
                      <DropdownMenuItem>Reschedule</DropdownMenuItem>
                      <DropdownMenuItem>Duplicate</DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem destructive>Cancel work order</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </ListPage>
  );
}

/** Loading holds the table's shape so the page does not reflow when data lands. */
function WorkOrdersLoading() {
  return (
    <div aria-busy="true" aria-live="polite" className="p-[var(--ds-space-3)]">
      <span className="sr-only">Loading work orders</span>
      <div className="space-y-[var(--ds-space-3)]">
        {Array.from({ length: 8 }, (_, index) => (
          <div key={index} className="flex items-center gap-[var(--ds-space-3)]">
            <Skeleton className="size-4" />
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-4 flex-1" />
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-4 w-24" />
          </div>
        ))}
      </div>
    </div>
  );
}
