"use client"

import type { ReactNode } from "react"
import { Button, Group, GroupContext, Input as AriaInput, Select, SelectValue, useSlottedContext, type SelectProps } from "react-aria-components"
import type { ControlSize } from "./button"
import { cx } from "./cx"
import { fieldBox, fieldPart, fieldPartButton, fieldSizes, type FieldVariant } from "./field"
import { ChevronDownIcon } from "./icons"
import { ListBox } from "./listbox"
import { Popover } from "./popover"

export const bareInput = "w-full min-w-0 bg-transparent outline-none placeholder:text-quaternary [&::-webkit-search-cancel-button]:hidden"

export interface InputGroupProps {
  size?: ControlSize
  variant?: FieldVariant
  /** Inside the field, next to the text: an icon or a small button */
  start?: ReactNode
  end?: ReactNode
  /** Joined to the edge of the field, behind a line: text or an InputGroupSelect */
  prefix?: ReactNode
  suffix?: ReactNode
  placeholder?: string
}

const Part = ({ children }: { children: ReactNode }) => (
  <div className={cx(fieldPart, "first:mr-1", typeof children === "string" && "px-(--field-x)")}>{children}</div>
)

/** The box itself, with room on either side of the text. */
export function InputGroup({ size = "lg", variant, start, end, prefix, suffix, placeholder }: InputGroupProps) {
  return (
    <Group className={cx(fieldBox(variant), fieldSizes[size], "flex items-center", !prefix && "pl-(--field-x)", !suffix && "pr-(--field-x)")}>
      {prefix && <Part>{prefix}</Part>}
      {start}
      <AriaInput placeholder={placeholder} className={bareInput} />
      {end}
      {suffix && <Part>{suffix}</Part>}
    </Group>
  )
}

/** A short list joined to the field: a country code, a currency, a domain. */
export function InputGroupSelect({ children, ...props }: Omit<SelectProps<object>, "className" | "children"> & { "aria-label": string; children: ReactNode }) {
  const group = useSlottedContext(GroupContext)
  return (
    <Select isDisabled={group?.isDisabled} {...props} className="flex self-stretch rounded-[inherit]">
      <Button className={cx(fieldPartButton, "flex items-center gap-1 rounded-[inherit] px-(--field-x)")}>
        {/* The field shows the short form, the list also shows the detail */}
        <SelectValue className="whitespace-nowrap [&_[data-detail]]:hidden" />
        <ChevronDownIcon />
      </Button>
      <Popover offset={8} className="min-w-48 [&_[role=option]]:text-sm">
        <ListBox>{children}</ListBox>
      </Popover>
    </Select>
  )
}
