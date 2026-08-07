import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { AlertCircle, AlertTriangle, CheckCircle2, Info } from "lucide-react";
import { cn } from "../../lib/utils";

const alertVariants = cva(
  cn(
    "flex min-w-0 items-start gap-[var(--ds-space-3)]",
    "rounded-[var(--ds-radius-surface)] border p-[var(--ds-space-3)] text-sm",
  ),
  {
    variants: {
      tone: {
        info: "border-[var(--ds-border)] bg-[var(--ds-surface-subtle)] text-[var(--ds-fg)]",
        success:
          "border-[var(--ds-success)]/30 bg-[var(--ds-success-surface)] text-[var(--ds-fg)]",
        warning:
          "border-[var(--ds-warning)]/30 bg-[var(--ds-warning-surface)] text-[var(--ds-fg)]",
        danger:
          "border-[var(--ds-danger)]/30 bg-[var(--ds-danger-surface)] text-[var(--ds-fg)]",
      },
    },
    defaultVariants: { tone: "info" },
  },
);

const toneIcon = {
  info: Info,
  success: CheckCircle2,
  warning: AlertTriangle,
  danger: AlertCircle,
} as const;

const toneIconColor = {
  info: "text-[var(--ds-muted)]",
  success: "text-[var(--ds-success)]",
  warning: "text-[var(--ds-warning)]",
  danger: "text-[var(--ds-danger)]",
} as const;

export interface AlertProps
  extends Omit<React.ComponentProps<"div">, "title">,
    VariantProps<typeof alertVariants> {
  title?: React.ReactNode;
  /** Actions belong inline so recovery is reachable from where the problem is stated. */
  action?: React.ReactNode;
}

/**
 * Explains a condition the user must understand: failure, risk, permission,
 * or confirmation. Every tone pairs color with an icon, and error copy states
 * what happened and how to recover.
 *
 * `tone="danger"` announces assertively; other tones announce politely.
 */
export function Alert({ className, tone = "info", title, action, children, ...props }: AlertProps) {
  const Icon = toneIcon[tone ?? "info"];
  return (
    <div
      role={tone === "danger" ? "alert" : "status"}
      className={cn(alertVariants({ tone }), className)}
      {...props}
    >
      <Icon aria-hidden className={cn("mt-0.5 size-4 shrink-0", toneIconColor[tone ?? "info"])} />
      <div className="min-w-0 flex-1">
        {title && <p className="font-medium">{title}</p>}
        {children && (
          <div className={cn("text-[var(--ds-muted)]", title && "mt-1")}>{children}</div>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export { alertVariants };
