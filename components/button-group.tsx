"use client"

import { useMemo, type ReactNode } from "react"
import { Group } from "react-aria-components"
import { ButtonGroupContext, type ButtonLook, type ButtonSize, type ButtonVariant } from "./button"
import { cx } from "./cx"

const corners = {
  lg: "[&>:first-child]:rounded-l-control-lg! [&>:last-child]:rounded-r-control-lg!",
  md: "[&>:first-child]:rounded-l-control-md! [&>:last-child]:rounded-r-control-md!",
  sm: "[&>:first-child]:rounded-l-control-sm! [&>:last-child]:rounded-r-control-sm!",
  xs: "[&>:first-child]:rounded-l-sm! [&>:last-child]:rounded-r-sm!",
  "2xs": "[&>:first-child]:rounded-l-sm! [&>:last-child]:rounded-r-sm!",
}

export interface ButtonGroupProps {
  /** Buttons, or a button and a Dropdown for a split button */
  children: ReactNode
  "aria-label": string
  variant?: Exclude<ButtonVariant, "link">
  size?: ButtonSize
  look?: ButtonLook
  /** As wide as the place it is in. All parts get the same width, except icon buttons. */
  fullWidth?: boolean
}

/** Joins buttons into one shape. The variant, the size and the look go to every button inside. */
export function ButtonGroup({ children, variant = "tertiary", size = "lg", look, fullWidth, ...props }: ButtonGroupProps) {
  const shared = useMemo(() => ({ variant, size, look }), [variant, size, look])
  return (
    <ButtonGroupContext value={shared}>
      {/* Buttons with a border share one line. Filled ones stand 1 px apart, so the seam is visible on any background */}
      <Group {...props} className={cx("inline-flex isolate [&>*]:rounded-none! [&>:focus-visible]:z-10", corners[size], fullWidth && "w-full [&>:not([aria-haspopup])]:flex-1", variant === "secondary" || variant === "tertiary" ? "[&>:not(:first-child)]:-ml-px [&>:hover]:z-1" : "gap-px")}>
        {children}
      </Group>
    </ButtonGroupContext>
  )
}
