import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn, focusRing } from "../../lib/utils";

const buttonVariants = cva(
  cn(
    "inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap",
    "rounded-[var(--ds-radius-control)] text-sm font-medium",
    "transition-[background-color,color,border-color,box-shadow,transform] duration-[var(--ds-motion-fast)] ease-[var(--ds-ease-out)]",
    "active:translate-y-px disabled:pointer-events-none disabled:opacity-50",
    "[&_svg]:size-4 [&_svg]:shrink-0",
    focusRing,
  ),
  {
    variants: {
      variant: {
        primary:
          "bg-[var(--ds-accent)] text-[var(--ds-accent-fg)] shadow-[var(--ds-shadow-raised)] hover:bg-[var(--ds-accent-hover)]",
        secondary:
          "border border-[var(--ds-border-control)] bg-[var(--ds-surface)] text-[var(--ds-fg)] hover:border-[var(--ds-border-strong)] hover:bg-[var(--ds-surface-subtle)]",
        ghost: "text-[var(--ds-fg)] hover:bg-[var(--ds-surface-subtle)]",
        destructive:
          "bg-[var(--ds-danger)] text-[var(--ds-danger-fg)] hover:bg-[var(--ds-danger-hover)]",
      },
      size: {
        sm: "h-[var(--ds-control-sm)] px-3",
        md: "h-[var(--ds-control-md)] px-4",
        lg: "h-[var(--ds-control-lg)] px-5",
        touch: "min-h-[var(--ds-control-touch)] px-5",
        icon: "size-[var(--ds-control-md)]",
      },
    },
    defaultVariants: { variant: "secondary", size: "md" },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

/**
 * Every button action in the system. Icon-only buttons must still carry an
 * accessible name via `aria-label` (UI013); `size="icon"` does not excuse it.
 */
export function Button({ className, variant, size, asChild, ...props }: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  return <Comp className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}

export { buttonVariants };
