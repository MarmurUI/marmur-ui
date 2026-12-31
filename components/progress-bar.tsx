"use client"

import type { ReactNode } from "react"
import { Label, ProgressBar as AriaProgressBar, type ProgressBarProps as AriaProgressBarProps } from "react-aria-components"
import { cx } from "./cx"

export type ProgressColor = "brand" | "success" | "warning" | "error"

export interface ProgressBarProps extends Omit<AriaProgressBarProps, "className" | "children"> {
  label?: ReactNode
  /** Hides the number next to the label. */
  hideValue?: boolean
  /** Thickness of the line: 8 or 4. */
  size?: "md" | "sm"
  color?: ProgressColor
}

const colors = { brand: "bg-brand-primary", success: "bg-success-primary", warning: "bg-warning-primary", error: "bg-error-primary" }

/** How much is done. Without a known end, set isIndeterminate. */
export function ProgressBar({ label, hideValue, size = "md", color = "brand", ...props }: ProgressBarProps) {
  return (
    <AriaProgressBar {...props} className="flex w-full flex-col gap-2">
      {({ percentage, valueText, isIndeterminate }) => {
        const value = !hideValue && !isIndeterminate && valueText
        return (
          <>
            {(label || value) && (
              <div className="flex justify-between gap-3 text-sm">
                <Label className="font-semibold text-secondary">{label}</Label>
                {value && <span className="text-tertiary tabular-nums">{value}</span>}
              </div>
            )}
            <div className={cx("overflow-hidden rounded-full bg-quaternary", size === "md" ? "h-2" : "h-1")}>
              <div className={cx("h-full rounded-full", colors[color], isIndeterminate ? "w-2/5 animate-progress motion-reduce:w-full motion-reduce:animate-none" : "transition-[width] duration-300 ease-out")} style={isIndeterminate ? undefined : { width: `${percentage}%` }} />
            </div>
          </>
        )
      }}
    </AriaProgressBar>
  )
}
