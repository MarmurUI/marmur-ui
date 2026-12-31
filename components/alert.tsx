import type { ReactNode } from "react"
import { cx } from "./cx"
import { CircleAlertIcon, CircleCheckIcon } from "./icons"

const colors = {
  info: ["border-info_subtle bg-info-tertiary", "text-fg-info-primary"],
  success: ["border-success_subtle bg-success-tertiary", "text-fg-success-primary"],
  warning: ["border-warning_subtle bg-warning-tertiary", "text-fg-warning-primary"],
  error: ["border-error_subtle bg-error-tertiary", "text-fg-error-primary"],
}

export function Alert({ color = "info", title, children }: { color?: keyof typeof colors; title: ReactNode; children?: ReactNode }) {
  const Icon = color === "success" ? CircleCheckIcon : CircleAlertIcon
  return (
    <div role={color === "error" ? "alert" : "status"} className={cx("flex w-full gap-3 rounded-xl border p-4 text-left", colors[color][0])}>
      <Icon className={cx("mt-px size-5 shrink-0", colors[color][1])} />
      <div className="flex min-w-0 flex-col gap-1 text-md">
        <p className="font-semibold text-primary">{title}</p>
        {children && <p className="text-secondary">{children}</p>}
      </div>
    </div>
  )
}
