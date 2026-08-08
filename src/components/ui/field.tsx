"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { AlertCircle } from "lucide-react";
import { cn } from "../../lib/utils";
import { Label } from "./label";

type FieldContextValue = {
  controlId: string;
  errorId: string;
  invalid: boolean;
  describedBy: string[];
  register: (id: string) => () => void;
};

const FieldContext = React.createContext<FieldContextValue | null>(null);

function useFieldContext(part: string): FieldContextValue {
  const context = React.useContext(FieldContext);
  if (!context) {
    throw new Error(`${part} must be rendered inside <Field>.`);
  }
  return context;
}

/**
 * Owns label/control/description/error association so a labelled, described,
 * and correctly announced form control is the cheapest thing to build and an
 * orphaned input is the expensive one (D-004, UI013).
 *
 * ```tsx
 * <Field invalid={Boolean(error)}>
 *   <FieldLabel>Purchase order</FieldLabel>
 *   <FieldControl><Input name="po" /></FieldControl>
 *   <FieldDescription>Appears on the customer invoice.</FieldDescription>
 *   {error && <FieldError>{error}</FieldError>}
 * </Field>
 * ```
 */
export function Field({
  className,
  invalid = false,
  ...props
}: React.ComponentProps<"div"> & { invalid?: boolean }) {
  const reactId = React.useId();
  const [describedBy, setDescribedBy] = React.useState<string[]>([]);

  const register = React.useCallback((id: string) => {
    setDescribedBy((ids) => (ids.includes(id) ? ids : [...ids, id]));
    return () => setDescribedBy((ids) => ids.filter((entry) => entry !== id));
  }, []);

  const value = React.useMemo<FieldContextValue>(
    () => ({
      controlId: `${reactId}-control`,
      errorId: `${reactId}-error`,
      invalid,
      describedBy,
      register,
    }),
    [reactId, invalid, describedBy, register],
  );

  return (
    <FieldContext.Provider value={value}>
      <div
        data-invalid={invalid || undefined}
        className={cn("flex min-w-0 flex-col gap-[var(--ds-space-2)]", className)}
        {...props}
      />
    </FieldContext.Provider>
  );
}

export function FieldLabel({ className, ...props }: React.ComponentProps<typeof Label>) {
  const field = useFieldContext("FieldLabel");
  return <Label htmlFor={field.controlId} className={className} {...props} />;
}

/**
 * Wraps any single control and injects id, description, and invalid state.
 *
 * Wrap the element that renders the DOM node. For compound primitives such as
 * `Select`, that is the trigger, not the root — a root that renders nothing
 * would swallow the id and leave the label pointing at nothing.
 */
export function FieldControl({ children }: { children: React.ReactElement }) {
  const field = useFieldContext("FieldControl");
  return (
    <Slot
      id={field.controlId}
      aria-invalid={field.invalid || undefined}
      aria-describedby={field.describedBy.join(" ") || undefined}
    >
      {children}
    </Slot>
  );
}

/** Inline help. Help sits here before it ever becomes a tooltip. */
export function FieldDescription({ className, ...props }: React.ComponentProps<"p">) {
  const field = useFieldContext("FieldDescription");
  const id = `${field.controlId}-description`;
  React.useEffect(() => field.register(id), [field, id]);
  return (
    <p id={id} className={cn("text-sm text-[var(--ds-muted)]", className)} {...props} />
  );
}

/** Validation message. Explains the fix, and carries an icon so the state is not color-only. */
export function FieldError({ className, children, ...props }: React.ComponentProps<"p">) {
  const field = useFieldContext("FieldError");
  React.useEffect(() => field.register(field.errorId), [field]);
  return (
    <p
      id={field.errorId}
      role="alert"
      className={cn(
        "flex items-start gap-[var(--ds-space-2)] text-sm text-[var(--ds-danger)]",
        className,
      )}
      {...props}
    >
      <AlertCircle aria-hidden className="mt-0.5 size-4 shrink-0" />
      <span>{children}</span>
    </p>
  );
}
