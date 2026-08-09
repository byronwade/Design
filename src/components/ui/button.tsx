import * as React from "react";
import { Slot, Slottable } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { LoaderCircle } from "lucide-react";
import { cn, focusRing } from "../../lib/utils";

const buttonVariants = cva(
  cn(
    "relative inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap",
    "rounded-[var(--ds-radius-control)] text-sm font-medium",
    "transition-[background-color,color,border-color,box-shadow,transform] duration-[var(--ds-motion-fast)] ease-[var(--ds-ease-out)]",
    "active:translate-y-px disabled:pointer-events-none disabled:opacity-50",
    "[&_svg]:size-[var(--ds-icon-md)] [&_svg]:shrink-0",
    focusRing,
  ),
  {
    variants: {
      variant: {
        primary:
          "bg-[var(--ds-action-primary)] text-[var(--ds-action-primary-fg)] shadow-[var(--ds-shadow-raised)] hover:bg-[var(--ds-action-primary-hover)]",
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
  /** Prevents activation, announces progress, and preserves the button label. */
  loading?: boolean;
  /** Optional progress copy. Omit it to preserve the button's existing width. */
  loadingText?: string;
}

/**
 * Every button action in the system. Icon-only buttons must still carry an
 * accessible name via `aria-label` (UI013); `size="icon"` does not excuse it.
 */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    className,
    variant,
    size,
    asChild = false,
    loading = false,
    loadingText,
    disabled,
    type,
    onClick,
    children,
    ...props
  },
  ref,
) {
  const Comp = asChild ? Slot : "button";
  const inert = disabled || loading;

  /*
   * The handler is attached only when it has something to do — a caller's
   * onClick, or an inert state whose activation must be swallowed.
   *
   * Attaching it unconditionally breaks the case this component exists to
   * serve: `<Button asChild><Link/></Button>` inside a Server Component.
   * Slot merges the handler onto the child, and a function prop crossing into
   * a Client Component throws "Event handlers cannot be passed to Client
   * Component props". A plain navigational button needs no handler at all, so
   * it should not manufacture one.
   */
  const handleClick =
    onClick || inert
      ? (event: React.MouseEvent<HTMLButtonElement>) => {
          if (inert) {
            event.preventDefault();
            return;
          }
          onClick?.(event);
        }
      : undefined;

  return (
    <Comp
      ref={ref}
      type={asChild ? undefined : (type ?? "button")}
      disabled={asChild ? undefined : inert}
      aria-disabled={asChild && inert ? true : undefined}
      aria-busy={loading || undefined}
      data-loading={loading || undefined}
      className={cn(
        buttonVariants({ variant, size }),
        asChild && inert && "pointer-events-none opacity-50",
        className,
      )}
      onClick={handleClick}
      {...props}
    >
      {loading && <LoaderCircle aria-hidden className="ds-spinner-motion" />}
      {/*
       * Slottable is what makes `asChild` survive the spinner slot. Slot
       * requires exactly one child, and `{loading && …}` contributes a second
       * one — `false` — even when nothing renders, so an `asChild` button
       * would throw "Slot failed to slot onto its children" whether or not it
       * was loading. Marking the real content tells Slot which child to merge
       * onto and where to place the spinner inside it.
       */}
      <Slottable>{loadingText && loading ? loadingText : children}</Slottable>
    </Comp>
  );
});

export interface IconButtonProps
  extends Omit<ButtonProps, "aria-label" | "children" | "size"> {
  /** Required accessible name for the icon-only action. */
  label: string;
  children: React.ReactNode;
}

/** Icon-only action with an accessible name made mandatory by the type system. */
export const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(
  function IconButton({ label, children, ...props }, ref) {
    return (
      <Button ref={ref} size="icon" aria-label={label} {...props}>
        {children}
      </Button>
    );
  },
);

export { buttonVariants };
