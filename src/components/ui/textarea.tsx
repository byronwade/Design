import * as React from "react";
import { cn, focusRing } from "../../lib/utils";

/** Multi-line textual input. Mirrors `Input` states exactly. */
export function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      className={cn(
        "w-full min-w-0 rounded-[var(--ds-radius-control)] py-2",
        "border border-[var(--ds-border-control)] bg-[var(--ds-surface)] px-3 text-sm text-[var(--ds-fg)]",
        "placeholder:text-[var(--ds-muted)] field-sizing-content min-h-[calc(var(--ds-control-md)*2)]",
        "transition-[border-color,box-shadow] duration-[var(--ds-motion-fast)] ease-[var(--ds-ease-out)]",
        "hover:border-[var(--ds-border-strong)]",
        "disabled:cursor-not-allowed disabled:opacity-50",
        "aria-[invalid=true]:border-[var(--ds-danger)] aria-[invalid=true]:ring-1 aria-[invalid=true]:ring-[var(--ds-danger)]",
        focusRing,
        className,
      )}
      {...props}
    />
  );
}
