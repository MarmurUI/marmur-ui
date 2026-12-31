import type { ReactNode } from "react"
import { cx } from "./cx"

export type BadgeColor = "neutral" | "brand" | "success" | "warning" | "error"

const colors = {
  neutral: "border-secondary bg-secondary text-secondary",
  brand: "border-info_subtle bg-brand-tertiary text-brand-secondary",
  success: "border-success_subtle bg-success-tertiary text-success-primary",
  warning: "border-warning_subtle bg-warning-tertiary text-warning-primary",
  error: "border-error_subtle bg-error-tertiary text-error-primary",
}

export function Badge({ color = "neutral", size = "sm", children }: { color?: BadgeColor; size?: "sm" | "xs"; children: ReactNode }) {
  return (
    <span className={cx("inline-flex items-center border font-semibold whitespace-nowrap", size === "sm" ? "h-(--size-control-sm) rounded-md px-2 text-sm" : "h-(--size-control-xs) rounded-sm px-1.5 text-xs", colors[color])}>
      {children}
    </span>
  )
}
