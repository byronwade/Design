import * as React from "react";
import { Search, X } from "lucide-react";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { cn } from "../../lib/utils";

export interface SearchFieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> { onClear?: () => void; }
export function SearchField({ className, value, defaultValue, onClear, ...props }: SearchFieldProps) {
  const hasValue = value != null ? String(value).length > 0 : defaultValue != null && String(defaultValue).length > 0;
  return <div className={cn("relative min-w-0", className)}><Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[var(--ds-muted)]"/><Input type="search" value={value} defaultValue={defaultValue} className="w-full pl-9 pr-9" {...props}/>{hasValue && onClear ? <Button type="button" variant="ghost" size="icon" aria-label="Clear search" onClick={onClear} className="absolute right-0 top-0"><X aria-hidden="true" className="size-4"/></Button> : null}</div>;
}
