/**
 * Specimen fixtures.
 *
 * Realistic operational data for a commercial mechanical-services contractor.
 * Specimens share it so the list, the detail workspace, and the evidence page
 * describe one coherent product rather than three unrelated demos.
 *
 * Deliberately awkward on purpose: long site names, a blocked job, an
 * unassigned job, a negative adjustment, and an amount wide enough to test
 * numeric alignment. Toy data hides the layout problems that real data finds.
 */

export type WorkOrderStatus =
  | "scheduled"
  | "in-progress"
  | "blocked"
  | "complete"
  | "cancelled";

export type WorkOrderPriority = "urgent" | "standard" | "low";

export interface WorkOrder {
  id: string;
  site: string;
  asset: string;
  status: WorkOrderStatus;
  priority: WorkOrderPriority;
  technician: string | null;
  window: string;
  /** Minor units, so specimen totals never inherit a float rounding bug. */
  amountCents: number;
  purchaseOrder: string | null;
  overdue?: boolean;
}

export const statusLabels: Record<WorkOrderStatus, string> = {
  scheduled: "Scheduled",
  "in-progress": "In progress",
  blocked: "Blocked",
  complete: "Complete",
  cancelled: "Cancelled",
};

export const priorityLabels: Record<WorkOrderPriority, string> = {
  urgent: "Urgent",
  standard: "Standard",
  low: "Low",
};

export const workOrders: WorkOrder[] = [
  {
    id: "WO-4821",
    site: "Northgate Medical Center",
    asset: "Rooftop unit 3 — compressor fault",
    status: "in-progress",
    priority: "urgent",
    technician: "R. Alvarez",
    window: "Today, 13:00–15:00",
    amountCents: 184000,
    purchaseOrder: "PO-99214",
  },
  {
    id: "WO-4820",
    site: "Riverside Logistics — Dock B",
    asset: "Make-up air handler quarterly service",
    status: "blocked",
    priority: "urgent",
    technician: "D. Okafor",
    window: "Today, 08:00–10:00",
    amountCents: 62500,
    purchaseOrder: null,
    overdue: true,
  },
  {
    id: "WO-4819",
    site: "Cascade Public Library, Fremont Branch",
    asset: "Boiler annual inspection",
    status: "scheduled",
    priority: "standard",
    technician: null,
    window: "Tomorrow, 09:00–12:00",
    amountCents: 47500,
    purchaseOrder: "PO-99187",
  },
  {
    id: "WO-4818",
    site: "Harbor Point Apartments",
    asset: "Unit 214 — no heat call",
    status: "scheduled",
    priority: "urgent",
    technician: "M. Chen",
    window: "Tomorrow, 07:30–09:00",
    amountCents: 29000,
    purchaseOrder: null,
  },
  {
    id: "WO-4817",
    site: "Sterling Foods Processing",
    asset: "Walk-in freezer — temperature drift",
    status: "complete",
    priority: "urgent",
    technician: "R. Alvarez",
    window: "Aug 5, 16:00–19:30",
    amountCents: 412750,
    purchaseOrder: "PO-99102",
  },
  {
    id: "WO-4816",
    site: "Meridian Office Park, Building C",
    asset: "VAV box rebalance, floors 2–4",
    status: "complete",
    priority: "standard",
    technician: "D. Okafor",
    window: "Aug 5, 09:00–14:00",
    amountCents: 138900,
    purchaseOrder: "PO-99088",
  },
  {
    id: "WO-4815",
    site: "Lakeview Elementary School",
    asset: "Filter change, all air handlers",
    status: "complete",
    priority: "low",
    technician: "M. Chen",
    window: "Aug 4, 06:00–08:00",
    amountCents: 21500,
    purchaseOrder: "PO-99061",
  },
  {
    id: "WO-4814",
    site: "Northgate Medical Center",
    asset: "Chiller loop pressure test",
    status: "cancelled",
    priority: "standard",
    technician: null,
    window: "Aug 4, 13:00–16:00",
    amountCents: 0,
    purchaseOrder: "PO-99055",
  },
  {
    id: "WO-4813",
    site: "Riverside Logistics — Dock A",
    asset: "Exhaust fan bearing replacement",
    status: "complete",
    priority: "standard",
    technician: "R. Alvarez",
    window: "Aug 1, 10:00–12:30",
    amountCents: 76400,
    purchaseOrder: "PO-98994",
  },
  {
    id: "WO-4812",
    site: "Cascade Public Library, Fremont Branch",
    asset: "Thermostat replacement, reading room",
    status: "complete",
    priority: "low",
    technician: "M. Chen",
    window: "Jul 31, 14:00–15:00",
    amountCents: 18250,
    purchaseOrder: null,
  },
];

export const technicians = ["R. Alvarez", "D. Okafor", "M. Chen"];

export interface ActivityEntry {
  at: string;
  actor: string;
  summary: string;
}

export const workOrderActivity: ActivityEntry[] = [
  {
    at: "Today, 13:42",
    actor: "R. Alvarez",
    summary: "Logged 1.5 h labor and requested a replacement contactor.",
  },
  {
    at: "Today, 13:04",
    actor: "R. Alvarez",
    summary: "Arrived on site and confirmed the compressor lockout.",
  },
  {
    at: "Today, 09:12",
    actor: "Dispatch",
    summary: "Assigned to R. Alvarez and moved to the 13:00 window.",
  },
  {
    at: "Today, 08:55",
    actor: "Northgate facilities",
    summary: "Reported OR wing at 78 °F and escalated to urgent.",
  },
];

export interface LineItem {
  description: string;
  quantity: string;
  unitCents: number;
  totalCents: number;
}

export const workOrderLineItems: LineItem[] = [
  {
    description: "Emergency diagnostic — after hours",
    quantity: "1.5 h",
    unitCents: 21000,
    totalCents: 31500,
  },
  {
    description: "Compressor contactor, 40 A",
    quantity: "1",
    unitCents: 8400,
    totalCents: 8400,
  },
  {
    description: "Refrigerant R-410A",
    quantity: "4 lb",
    unitCents: 5200,
    totalCents: 20800,
  },
  {
    description: "Labor — certified technician",
    quantity: "6 h",
    unitCents: 18000,
    totalCents: 108000,
  },
  {
    description: "Service agreement credit",
    quantity: "1",
    unitCents: -15000,
    totalCents: -15000,
  },
];

export interface RevenueRow {
  segment: string;
  currentCents: number;
  priorCents: number;
  jobs: number;
  marginPercent: number;
}

export const revenueBySegment: RevenueRow[] = [
  {
    segment: "Emergency service",
    currentCents: 41285000,
    priorCents: 33190000,
    jobs: 184,
    marginPercent: 38.2,
  },
  {
    segment: "Planned maintenance",
    currentCents: 28640000,
    priorCents: 29105000,
    jobs: 412,
    marginPercent: 44.6,
  },
  {
    segment: "Installation",
    currentCents: 19875000,
    priorCents: 24460000,
    jobs: 27,
    marginPercent: 21.4,
  },
  {
    segment: "Inspections",
    currentCents: 6420000,
    priorCents: 5980000,
    jobs: 231,
    marginPercent: 51.3,
  },
];

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

/** One money formatter for every specimen — units and precision stay consistent. */
export function formatCents(cents: number): string {
  return currency.format(cents / 100);
}

export function formatCompactCents(cents: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(cents / 100);
}
