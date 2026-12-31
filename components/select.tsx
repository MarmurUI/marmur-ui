"use client"

import type { ReactNode } from "react"
import { Button, Select as AriaSelect, SelectValue, type SelectProps as AriaSelectProps } from "react-aria-components"
import type { ControlSize } from "./button"
import { cx } from "./cx"
import { Field, fieldBox, fieldRoot, fieldSizes, type FieldProps, type FieldVariant } from "./field"
import { ChevronDownIcon } from "./icons"
import { ListBox, ListBoxItem } from "./listbox"
import { Popover } from "./popover"

export interface SelectProps extends Omit<AriaSelectProps<object>, "className" | "children">, FieldProps {
  size?: ControlSize
  variant?: FieldVariant
  children: ReactNode
}

export function Select({ label, hint, errorMessage, status, look, size = "lg", variant, children, ...props }: SelectProps) {
  return (
    <AriaSelect {...props} data-status={status} data-look={look} className={fieldRoot}>
      <Field label={label} hint={hint} errorMessage={errorMessage}>
        <Button className={cx(fieldBox(variant), fieldSizes[size], "flex w-full items-center px-(--field-x) text-left")}>
          <SelectValue className="flex-1 truncate data-[placeholder]:text-quaternary" />
          <ChevronDownIcon />
        </Button>
      </Field>
      <Popover offset={8} className="w-(--trigger-width) [&_[role=option]]:text-sm">
        <ListBox>{children}</ListBox>
      </Popover>
    </AriaSelect>
  )
}

export { ListBoxItem as SelectItem }
