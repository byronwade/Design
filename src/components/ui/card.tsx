import * as React from "react"; import { cn } from "../../lib/utils";
export function Card({className,...props}:React.ComponentProps<"section">){return <section className={cn("rounded-[var(--ds-radius-surface)] border border-[var(--ds-border)] bg-[var(--ds-surface)]",className)} {...props}/>}
export function CardHeader({className,...props}:React.ComponentProps<"header">){return <header className={cn("p-4 pb-2",className)} {...props}/>}
export function CardContent({className,...props}:React.ComponentProps<"div">){return <div className={cn("p-4 pt-2",className)} {...props}/>}
