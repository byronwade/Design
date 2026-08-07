import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";

const badgeVariants = cva("inline-flex min-h-5 items-center rounded-full px-2 py-0.5 text-xs font-medium", { variants: { tone: { neutral: "bg-[var(--ds-surface-subtle)] text-[var(--ds-fg)]", accent: "bg-[var(--ds-accent-soft)] text-[var(--ds-accent-strong)]", success: "bg-[var(--ds-success-soft)] text-[var(--ds-success-strong)]", warning: "bg-[var(--ds-warning-soft)] text-[var(--ds-warning-strong)]", danger: "bg-[var(--ds-danger-soft)] text-[var(--ds-danger-strong)]" } }, defaultVariants: { tone: "neutral" } });
export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement>, VariantProps<typeof badgeVariants> {}
export function Badge({ className, tone, ...props }: BadgeProps) { return <span className={cn(badgeVariants({ tone }), className)} {...props} />; }
