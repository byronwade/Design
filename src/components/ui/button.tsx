import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";
const buttonVariants = cva("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[var(--ds-radius-control)] text-sm font-medium transition-[background-color,color,border-color,box-shadow,transform] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ds-accent)] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:translate-y-px",{variants:{variant:{primary:"bg-[var(--ds-accent)] text-[var(--ds-accent-fg)]",secondary:"border border-[var(--ds-border)] bg-[var(--ds-surface)] text-[var(--ds-fg)] hover:border-[var(--ds-border-strong)]",ghost:"text-[var(--ds-fg)] hover:bg-[var(--ds-surface-subtle)]",destructive:"bg-[var(--ds-danger)] text-white"},size:{sm:"h-[var(--ds-control-sm)] px-3",md:"h-[var(--ds-control-md)] px-4",touch:"min-h-[var(--ds-control-touch)] px-4",icon:"size-[var(--ds-control-md)]"}},defaultVariants:{variant:"secondary",size:"md"}});
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants>{asChild?:boolean}
export function Button({className,variant,size,asChild,...props}:ButtonProps){const Comp=asChild?Slot:"button";return <Comp className={cn(buttonVariants({variant,size}),className)} {...props}/>}
export {buttonVariants};
