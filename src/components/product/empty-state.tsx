import * as React from "react";
import { cn } from "../../lib/utils";
export interface EmptyStateProps { title: string; description?: string; icon?: React.ReactNode; action?: React.ReactNode; className?: string; }
export function EmptyState({ title, description, icon, action, className }: EmptyStateProps) { return <section className={cn("flex min-h-48 flex-col items-center justify-center gap-[var(--ds-space-3)] px-6 py-10 text-center", className)}>{icon ? <div className="text-[var(--ds-muted)]">{icon}</div> : null}<div className="grid max-w-md gap-1"><h3 className="text-sm font-semibold text-[var(--ds-fg)]">{title}</h3>{description ? <p className="text-sm leading-relaxed text-[var(--ds-muted)]">{description}</p> : null}</div>{action}</section>; }
