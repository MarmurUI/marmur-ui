"use client"

import { createContext, useContext } from "react"
import { SelectionIndicator, Tab as AriaTab, TabList as AriaTabList, TabPanel as AriaTabPanel, Tabs as AriaTabs, type TabListProps, type TabPanelProps, type TabProps, type TabsProps, composeRenderProps } from "react-aria-components"
import type { ControlSize } from "./button"
import { cx } from "./cx"
import { segment, segmentList, segmentPlate, segmentSizes } from "./segments"

export type TabsVariant = "primary" | "underline"
const Variant = createContext<TabsVariant>("primary")

export const Tabs = (props: Omit<TabsProps, "className">) => <AriaTabs {...props} className="flex w-full flex-col gap-4" />

const underlineList = "flex gap-5 border-b border-tertiary"
const underlineSizes = { lg: "h-(--size-control-lg) text-sm", md: "h-(--size-control-md) text-sm", sm: "h-(--size-control-sm) text-xs" }
const underlineTab =
  "focus-ring relative flex cursor-pointer items-center gap-1.5 rounded-xs font-semibold whitespace-nowrap text-tertiary transition-colors duration-100 select-none hover:text-secondary data-[selected]:text-primary data-[disabled]:cursor-not-allowed data-[disabled]:text-quaternary"

export interface TabListOptions extends Omit<TabListProps<object>, "className"> {
  size?: ControlSize
  variant?: TabsVariant
  /** As wide as the place it is in, with tabs of the same width. */
  fullWidth?: boolean
}

export const TabList = ({ size = "lg", variant = "primary", fullWidth, ...props }: TabListOptions) => (
  <Variant value={variant}>
    <AriaTabList {...props} className={cx(variant === "underline" ? [underlineList, underlineSizes[size]].join(" ") : [segmentList, segmentSizes[size]].join(" "), fullWidth && "w-full [&>*]:flex-1 [&>*]:justify-center", "[&_svg]:size-4 [&_svg]:shrink-0")} />
  </Variant>
)

export function Tab(props: Omit<TabProps, "className">) {
  const underline = useContext(Variant) === "underline"
  return (
    <AriaTab {...props} className={underline ? underlineTab : segment}>
      {composeRenderProps(props.children, (children) => <><SelectionIndicator className={underline ? "absolute inset-x-0 -bottom-px h-0.5 bg-brand-primary transition-[translate,width] duration-200 ease-out" : segmentPlate} />{children}</>)}
    </AriaTab>
  )
}

export const TabPanel = (props: Omit<TabPanelProps, "className">) => <AriaTabPanel {...props} className="focus-ring rounded-sm text-md text-tertiary data-[inert]:hidden" />
