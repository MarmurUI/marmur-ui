"use client"

import { SelectionIndicator, ToggleButton as AriaToggleButton, ToggleButtonGroup as AriaToggleButtonGroup, type ToggleButtonGroupProps, type ToggleButtonProps, composeRenderProps } from "react-aria-components"
import type { ControlSize } from "./button"
import { cx } from "./cx"
import { segment, segmentList, segmentPlate, segmentSizes } from "./segments"

/** One choice out of a few, shown as segments. */
export function ToggleButtonGroup({ size = "md", ...props }: Omit<ToggleButtonGroupProps, "className"> & { size?: ControlSize }) {
  return <AriaToggleButtonGroup disallowEmptySelection {...props} className={cx(segmentList, segmentSizes[size])} />
}

export const ToggleButton = (props: Omit<ToggleButtonProps, "className">) => (
  <AriaToggleButton {...props} className={segment}>
    {composeRenderProps(props.children, (children) => <><SelectionIndicator className={segmentPlate} />{children}</>)}
  </AriaToggleButton>
)
