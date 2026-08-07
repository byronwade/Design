import * as React from "react";
import { cn } from "../../lib/utils";

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {}
export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(function Select({ className, children, ...props }, ref) {
  return <select ref={ref} className={cn("h-[var(--ds-control-md)] rounded-[var(--ds-radius-control)] border border-[var(--ds-border)] bg-[var(--ds-surface)] px-3 text-sm text-[var(--ds-fg)] outline-none transition-[border-color,box-shadow] focus-visible:border-[var(--ds-border-strong)] focus-visible:ring-2 focus-visible:ring-[var(--ds-accent)] disabled:opacity-50", className)} {...props}>{children}</select>;
});
