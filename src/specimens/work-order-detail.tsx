"use client";

import * as React from "react";
import { ChevronLeft, MoreHorizontal, Printer, RotateCw } from "lucide-react";
import { Alert } from "../components/ui/alert";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../components/ui/dropdown-menu";
import { Separator } from "../components/ui/separator";
import { Skeleton } from "../components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { DetailPage } from "../patterns/detail-page";
import { formatCents, workOrderActivity, workOrderLineItems } from "./fixtures";
import type { SpecimenState } from "./types";

const workOrder = {
  id: "WO-4821",
  site: "Northgate Medical Center",
  asset: "Rooftop unit 3 — compressor fault",
  contact: "J. Whitfield, Facilities",
  phone: "(206) 555-0147",
  address: "1420 Northgate Way, Seattle WA 98125",
  purchaseOrder: "PO-99214",
  agreement: "Platinum service agreement",
  opened: "Today, 08:55",
  window: "Today, 13:00–15:00",
  technician: "R. Alvarez",
};

const total = workOrderLineItems.reduce((sum, line) => sum + line.totalCents, 0);

/**
 * Canonical record workspace.
 *
 * Identity, status, and the primary action stay in the header and stay put.
 * Tabs switch peer views of the same object without moving the user. The
 * inspector carries context that supports the work — customer, agreement,
 * activity — and never becomes the work itself.
 *
 * The destructive action is deliberately three things at once: separated from
 * the primary action, confirmed in a dialog that states the consequence, and
 * reversible for a stated window.
 */
export function WorkOrderDetailSpecimen({ state = "default" }: { state?: SpecimenState }) {
  if (state === "loading") {
    return <WorkOrderDetailLoading />;
  }

  return (
    <DetailPage
      eyebrow={
        <a href="#work-orders" className="inline-flex items-center gap-1 hover:underline">
          <ChevronLeft aria-hidden className="size-4" />
          Work orders
        </a>
      }
      title={`${workOrder.id} · ${workOrder.site}`}
      description={workOrder.asset}
      meta={
        <>
          <Badge tone="accent">In progress</Badge>
          <Badge tone="danger">Urgent</Badge>
          <span className="text-sm text-[var(--ds-muted)]">
            {workOrder.technician} · {workOrder.window}
          </span>
        </>
      }
      actions={
        <>
          <Button variant="ghost" size="icon" aria-label="Print work order">
            <Printer aria-hidden />
          </Button>
          <Button variant="secondary">Add note</Button>
          <Button variant="primary">Complete and invoice</Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="More work order actions">
                <MoreHorizontal aria-hidden />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>Reassign technician</DropdownMenuItem>
              <DropdownMenuItem>Reschedule</DropdownMenuItem>
              <DropdownMenuItem>Duplicate</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem destructive>Cancel work order</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </>
      }
      inspector={
        <>
          <Card>
            <CardHeader>
              <CardTitle>Customer</CardTitle>
            </CardHeader>
            <CardContent className="text-sm">
              <dl className="space-y-[var(--ds-space-3)]">
                <DetailRow label="Site" value={workOrder.site} />
                <DetailRow label="Address" value={workOrder.address} />
                <DetailRow label="Contact" value={workOrder.contact} />
                <DetailRow label="Phone" value={workOrder.phone} />
              </dl>
              <Separator className="my-[var(--ds-space-3)]" />
              <dl className="space-y-[var(--ds-space-3)]">
                <DetailRow label="Agreement" value={workOrder.agreement} />
                <DetailRow label="Purchase order" value={workOrder.purchaseOrder} />
                <DetailRow label="Opened" value={workOrder.opened} />
              </dl>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <ol className="space-y-[var(--ds-space-4)]">
                {workOrderActivity.map((entry) => (
                  <li key={entry.at} className="text-sm">
                    <p className="text-[var(--ds-fg)]">{entry.summary}</p>
                    <p className="mt-1 text-xs text-[var(--ds-muted)]">
                      {entry.actor} · {entry.at}
                    </p>
                  </li>
                ))}
              </ol>
            </CardContent>
          </Card>
        </>
      }
    >
      {state === "error" && (
        <Alert
          tone="danger"
          className="mb-[var(--ds-space-4)]"
          title="Line items could not be saved"
          action={
            <Button size="sm" variant="secondary">
              <RotateCw aria-hidden />
              Retry
            </Button>
          }
        >
          The last change was kept locally and has not reached the billing service. Retry before
          completing the job so the invoice matches what the technician recorded.
        </Alert>
      )}

      {state === "no-results" && (
        <Alert tone="warning" className="mb-[var(--ds-space-4)]" title="Waiting on a part">
          This job is blocked until the 40 A contactor arrives. The scheduled window stays
          reserved for 24 hours.
        </Alert>
      )}

      <Tabs defaultValue="work">
        <TabsList>
          <TabsTrigger value="work">Work</TabsTrigger>
          <TabsTrigger value="billing">Billing</TabsTrigger>
          <TabsTrigger value="attachments">Attachments</TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
        </TabsList>

        <TabsContent value="work" className="space-y-[var(--ds-space-4)]">
          <Card>
            <CardHeader>
              <CardTitle>Reported problem</CardTitle>
            </CardHeader>
            <CardContent className="max-w-[var(--ds-measure-prose)] text-sm leading-relaxed">
              <p>
                Operating rooms in the east wing reached 78 °F overnight. Building automation
                shows rooftop unit 3 short-cycling since 04:10 and the compressor is locked out
                on high head pressure.
              </p>
              <p className="mt-[var(--ds-space-3)] text-[var(--ds-muted)]">
                Reported by {workOrder.contact} · {workOrder.opened}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Line items</CardTitle>
              <Button size="sm" variant="secondary">
                Add line item
              </Button>
            </CardHeader>
            <CardContent className="px-0 pb-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Description</TableHead>
                    <TableHead numeric>Quantity</TableHead>
                    <TableHead numeric>Unit</TableHead>
                    <TableHead numeric>Total</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {workOrderLineItems.map((line) => (
                    <TableRow key={line.description}>
                      <TableCell>{line.description}</TableCell>
                      <TableCell numeric>{line.quantity}</TableCell>
                      <TableCell numeric>{formatCents(line.unitCents)}</TableCell>
                      <TableCell numeric>{formatCents(line.totalCents)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
                <TableFooter>
                  <TableRow>
                    <TableCell colSpan={3}>Total before tax</TableCell>
                    <TableCell numeric>{formatCents(total)}</TableCell>
                  </TableRow>
                </TableFooter>
              </Table>
            </CardContent>
          </Card>

          <div className="flex flex-wrap items-center justify-between gap-[var(--ds-space-3)]">
            <p className="text-sm text-[var(--ds-muted)]">
              Cancelling releases the technician and voids the reserved window.
            </p>
            <CancelWorkOrderDialog />
          </div>
        </TabsContent>

        <TabsContent value="billing">
          <Card>
            <CardContent className="pt-[var(--ds-space-4)] text-sm text-[var(--ds-muted)]">
              Billing opens once the technician marks the job complete.
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="attachments">
          <Card>
            <CardContent className="pt-[var(--ds-space-4)] text-sm text-[var(--ds-muted)]">
              Two photos and one nameplate scan.
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="history">
          <Card>
            <CardContent className="pt-[var(--ds-space-4)] text-sm text-[var(--ds-muted)]">
              Full audit trail for this work order.
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </DetailPage>
  );
}

function DetailRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[7rem_minmax(0,1fr)] gap-[var(--ds-space-3)]">
      <dt className="text-[var(--ds-muted)]">{label}</dt>
      <dd className="min-w-0 break-words">{value}</dd>
    </div>
  );
}

/**
 * Destructive confirmation. The dialog names the object, states what is lost,
 * states what is recoverable, and puts the destructive verb on the button so
 * the user is never confirming the word "OK".
 */
function CancelWorkOrderDialog() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary">Cancel work order</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Cancel {workOrder.id}?</DialogTitle>
          <DialogDescription>
            {workOrder.site} · {workOrder.asset}
          </DialogDescription>
        </DialogHeader>
        <div className="mt-[var(--ds-space-4)] space-y-[var(--ds-space-3)] text-sm">
          <p>
            {workOrder.technician} is released from the {workOrder.window.toLowerCase()} window
            and the customer contact is notified. Recorded labor and parts stay on the record.
          </p>
          <p className="text-[var(--ds-muted)]">
            You can reopen this work order for 30 days.
          </p>
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="secondary">Keep work order</Button>
          </DialogClose>
          <Button variant="destructive">Cancel work order</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function WorkOrderDetailLoading() {
  return (
    <DetailPage
      title={<Skeleton className="h-6 w-80" />}
      meta={<Skeleton className="h-5 w-64" />}
      inspector={
        <Card aria-busy="true">
          <CardContent className="space-y-[var(--ds-space-3)] pt-[var(--ds-space-4)]">
            {Array.from({ length: 6 }, (_, index) => (
              <Skeleton key={index} className="h-4 w-full" />
            ))}
          </CardContent>
        </Card>
      }
    >
      <div aria-busy="true" aria-live="polite" className="space-y-[var(--ds-space-4)]">
        <span className="sr-only">Loading work order</span>
        <Skeleton className="h-9 w-72" />
        <Skeleton className="h-40 w-full" />
        <Skeleton className="h-64 w-full" />
      </div>
    </DetailPage>
  );
}
