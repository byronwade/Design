import * as React from "react";
import { cn } from "../../lib/utils";

export function Label({ className, ...props }: React.LabelHTMLAttributes<HTMLLabelElement>) { return <label className={cn("text-sm font-medium text-[var(--ds-fg)]", className)} {...props} />; }
export function Field({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) { return <div className={cn("grid gap-[var(--ds-space-2)]", className)} {...props} />; }
export function FieldDescription({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) { return <p className={cn("text-xs leading-relaxed text-[var(--ds-muted)]", className)} {...props} />; }
export function FieldError({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) { return <p role="alert" className={cn("text-xs leading-relaxed text-[var(--ds-danger)]", className)} {...props} />; }
