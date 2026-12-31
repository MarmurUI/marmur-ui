"use client"

import type { ReactNode } from "react"
import { DialogTrigger, Popover as AriaPopover, type PopoverProps } from "react-aria-components"
import { cx } from "./cx"
import { panel } from "./listbox"
import { ScrollArea } from "./scroll-area"

/** Holds the button and the popover it opens */
export const PopoverTrigger = DialogTrigger

export function Popover({ className, children, ...props }: Omit<PopoverProps, "className" | "children"> & { className?: string; children: ReactNode }) {
  return <AriaPopover offset={4} {...props} className={cx(panel, "flex p-0! data-[entering]:animate-pop-in", className)}>
    {/* A long list scrolls inside the panel. The padding belongs to the content, so a full-width separator fits. */}
    <ScrollArea className="flex-1 rounded-[inherit]" contentClassName="p-1">{children}</ScrollArea>
  </AriaPopover>
}
