import * as React from "react";
import { cn } from "../../lib/utils";
export interface InspectorProps { title?: React.ReactNode; actions?: React.ReactNode; children: React.ReactNode; className?: string; }
export function Inspector({ title, actions, children, className }: InspectorProps) { return <aside className={cn("min-w-0 border-l border-[var(--ds-border)] bg-[var(--ds-surface)]", className)}>{title || actions ? <header className="flex min-h-[var(--ds-control-touch)] items-center gap-2 border-b border-[var(--ds-border)] px-4"><div className="min-w-0 flex-1 truncate text-sm font-semibold text-[var(--ds-fg)]">{title}</div>{actions}</header> : null}<div className="p-4">{children}</div></aside>; }
