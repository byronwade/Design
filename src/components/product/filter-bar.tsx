import * as React from "react";
import { cn } from "../../lib/utils";
export interface FilterBarProps { search?: React.ReactNode; filters?: React.ReactNode; view?: React.ReactNode; bulk?: React.ReactNode; actions?: React.ReactNode; className?: string; }
export function FilterBar({ search, filters, view, bulk, actions, className }: FilterBarProps) { return <div className={cn("flex min-h-[var(--ds-control-touch)] flex-wrap items-center gap-2 border-b border-[var(--ds-border)] py-2", className)}>{search ? <div className="min-w-48 flex-1 sm:max-w-sm">{search}</div> : null}{filters}<div className="ml-auto flex items-center gap-2">{bulk}{view}{actions}</div></div>; }
