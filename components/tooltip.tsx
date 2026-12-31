"use client"

import type { ReactElement, ReactNode } from "react"
import { OverlayArrow, Tooltip as AriaTooltip, TooltipTrigger } from "react-aria-components"

export interface TooltipProps {
  content: ReactNode
  children: ReactElement
  /** The side of the control. It moves to the other side when there is no room. */
  placement?: "top" | "bottom" | "left" | "right"
  /** Keep it open after a press, when the text says what happened. */
  stay?: boolean
}

/** Wraps one focusable control. */
export function Tooltip({ content, children, placement = "top", stay }: TooltipProps) {
  return (
    <TooltipTrigger delay={300} closeDelay={0} shouldCloseOnPress={!stay}>
      {children}
      <AriaTooltip placement={placement} offset={9} arrowBoundaryOffset={14} className={tooltipClass + " group data-[entering]:animate-pop-in"}>
        <OverlayArrow><TooltipArrow className="group-data-[placement=bottom]:rotate-180 group-data-[placement=left]:-rotate-90 group-data-[placement=right]:rotate-90" /></OverlayArrow>
        {content}
      </AriaTooltip>
    </TooltipTrigger>
  )
}

/* The shadow goes around the text and the arrow together, so it is a filter. It falls lower than it spreads, so the top edge stays sharp */
export const tooltipClass = "max-w-64 rounded-md border border-secondary bg-secondary px-2 py-1 text-xs font-semibold text-primary [filter:drop-shadow(0_2px_2px_var(--shadow-color-sm-1))]"

/** Points down from the top of a square, so it can turn to any side. It lies over the border, and its own line goes on around the tip. */
export const TooltipArrow = ({ className = "" }: { className?: string }) => (
  <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" className={"block overflow-visible " + className}>
    <path className="fill-bg-secondary" d="M0 0H14V.5C12.2 .5 11.2 1.1 10.3 2.2L8.3 4.7Q7 6.2 5.7 4.7L3.7 2.2C2.8 1.1 1.8 .5 0 .5Z" />
    <path className="stroke-border-secondary" fill="none" d="M0 .5C1.8 .5 2.8 1.1 3.7 2.2L5.7 4.7Q7 6.2 8.3 4.7L10.3 2.2C11.2 1.1 12.2 .5 14 .5" />
  </svg>
)
