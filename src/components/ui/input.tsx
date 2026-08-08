import * as React from "react";
import { cn, focusRing } from "../../lib/utils";

/**
 * Single-line textual input. Set `aria-invalid` to surface the error
 * treatment; the error text itself belongs to `Field` so the message is
 * announced, not merely colored (UI013).
 */
export const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(
  function Input({ className, ...props }, ref) {
    return (
      <input
        ref={ref}
        className={cn(
          "h-[var(--ds-control-md)] w-full min-w-0 rounded-[var(--ds-radius-control)]",
          "border border-[var(--ds-border-control)] bg-[var(--ds-surface)] px-3 text-sm text-[var(--ds-fg)]",
          "placeholder:text-[var(--ds-muted)]",
          "transition-[border-color,box-shadow,background-color] duration-[var(--ds-motion-fast)] ease-[var(--ds-ease-out)]",
          "hover:border-[var(--ds-border-strong)] read-only:bg-[var(--ds-surface-subtle)]",
          "disabled:cursor-not-allowed disabled:opacity-50",
          "aria-[invalid=true]:border-[var(--ds-danger)] aria-[invalid=true]:ring-1 aria-[invalid=true]:ring-[var(--ds-danger)]",
          focusRing,
          className,
        )}
        {...props}
      />
    );
  },
);
