"use client"

import type { ReactNode } from "react"
import { Button, ComboBox as AriaComboBox, Group, Input, type ComboBoxProps as AriaComboBoxProps } from "react-aria-components"
import type { ControlSize } from "./button"
import { cx } from "./cx"
import { Field, fieldBox, fieldRoot, fieldSizes, type FieldProps, type FieldVariant } from "./field"
import { ChevronDownIcon } from "./icons"
import { bareInput } from "./input-group"
import { ListBox, ListBoxItem } from "./listbox"
import { Popover } from "./popover"

export interface ComboboxProps extends Omit<AriaComboBoxProps<object>, "className" | "children">, FieldProps {
  size?: ControlSize
  variant?: FieldVariant
  placeholder?: string
  /** Inside the field, before the text: an icon */
  start?: ReactNode
  /** Shown when nothing in the list matches the text. */
  emptyText?: ReactNode
  children: ReactNode
}

/** A select with a text field: typing makes the list shorter. */
export function Combobox({ label, hint, errorMessage, status, look, size = "lg", variant, placeholder, start, emptyText = "Nothing found", children, ...props }: ComboboxProps) {
  return (
    <AriaComboBox allowsEmptyCollection {...props} data-status={status} data-look={look} className={fieldRoot}>
      <Field label={label} hint={hint} errorMessage={errorMessage}>
        <Group className={cx(fieldBox(variant), fieldSizes[size], "flex items-center pl-(--field-x)")}>
          {start}
          <Input placeholder={placeholder} className={bareInput} />
          <Button className="flex shrink-0 cursor-pointer items-center self-stretch pr-(--field-x) pl-1 text-fg-tertiary outline-none data-[disabled]:cursor-not-allowed data-[hovered]:text-fg-secondary data-[disabled]:text-current"><ChevronDownIcon /></Button>
        </Group>
      </Field>
      <Popover offset={8} className="w-(--trigger-width) [&_[role=option]]:text-sm">
        <ListBox renderEmptyState={() => <p className="px-2 py-2.5 text-sm text-tertiary">{emptyText}</p>}>{children}</ListBox>
      </Popover>
    </AriaComboBox>
  )
}

export { ListBoxItem as ComboboxItem }
