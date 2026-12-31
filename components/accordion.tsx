"use client"

import type { ReactNode } from "react"
import { Button, Disclosure, DisclosureGroup, DisclosurePanel, Heading, type DisclosureGroupProps, type DisclosureProps } from "react-aria-components"
import { ChevronDownIcon } from "./icons"

export type AccordionProps = Omit<DisclosureGroupProps, "className">

/** Opening a section closes the one that was open. With allowsMultipleExpanded they do not depend on each other. */
export const Accordion = (props: AccordionProps) => <DisclosureGroup {...props} className="w-full divide-y divide-border-secondary text-left" />

export interface AccordionItemProps extends Omit<DisclosureProps, "className" | "children"> {
  title: ReactNode
  /** Level of the title in the headings of the page */
  level?: number
  children: ReactNode
}

export function AccordionItem({ title, level = 3, children, ...props }: AccordionItemProps) {
  return (
    <Disclosure {...props} className="group/item">
      <Heading level={level}>
        <Button slot="trigger" className="focus-ring group flex w-full cursor-pointer items-start justify-between gap-4 rounded-sm py-4 text-left text-md font-semibold text-primary data-[disabled]:cursor-not-allowed data-[disabled]:text-quaternary">
          {title}
          <ChevronDownIcon className="mt-px size-5 shrink-0 text-fg-tertiary transition duration-200 ease-out group-data-[expanded]/item:rotate-180 group-data-[hovered]:text-fg-secondary group-data-[disabled]:text-current" />
        </Button>
      </Heading>
      <DisclosurePanel className="h-(--disclosure-panel-height) overflow-clip transition-[height] duration-200 ease-out">
        <div className="pr-9 pb-4 text-md text-tertiary">{children}</div>
      </DisclosurePanel>
    </Disclosure>
  )
}
