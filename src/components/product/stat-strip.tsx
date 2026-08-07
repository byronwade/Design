import * as React from "react";
import { cn } from "../../lib/utils";
export interface StatProps { label: React.ReactNode; value: React.ReactNode; detail?: React.ReactNode; className?: string; }
export function Stat({ label, value, detail, className }: StatProps) { return <div className={cn("grid min-w-0 gap-1", className)}><span className="text-xs font-medium text-[var(--ds-muted)]">{label}</span><strong className="truncate text-lg font-semibold tabular-nums text-[var(--ds-fg)]">{value}</strong>{detail ? <span className="text-xs text-[var(--ds-muted)]">{detail}</span> : null}</div>; }
export function StatStrip({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) { return <div className={cn("grid gap-[var(--ds-space-6)] border-y border-[var(--ds-border)] py-[var(--ds-space-4)] sm:grid-cols-2 lg:grid-cols-4", className)} {...props}/>; }
