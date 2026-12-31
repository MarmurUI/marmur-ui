"use client"

import { Button, Group, Input as AriaInput, NumberField as AriaNumberField, type NumberFieldProps as AriaNumberFieldProps } from "react-aria-components"
import type { ControlSize } from "./button"
import { cx } from "./cx"
import { Field, fieldBox, fieldPart, fieldPartButton, fieldRoot, fieldSizes, type FieldProps, type FieldVariant } from "./field"
import { MinusIcon, PlusIcon } from "./icons"
import { bareInput } from "./input-group"

export interface NumberFieldProps extends Omit<AriaNumberFieldProps, "className" | "children">, FieldProps {
  size?: ControlSize
  variant?: FieldVariant
  placeholder?: string
}

const step = cx(fieldPart, fieldPartButton, "aspect-square justify-center")

/** Takes digits only. The buttons, the arrow keys and Page Up or Down change the value. */
export function NumberField({ label, hint, errorMessage, status, look, size = "lg", variant, placeholder, ...props }: NumberFieldProps) {
  return (
    <AriaNumberField {...props} data-status={status} data-look={look} className={fieldRoot}>
      <Field label={label} hint={hint} errorMessage={errorMessage}>
        <Group className={cx(fieldBox(variant), fieldSizes[size], "flex items-center")}>
          <Button slot="decrement" className={step}><MinusIcon /></Button>
          <AriaInput placeholder={placeholder} className={cx(bareInput, "text-center tabular-nums")} />
          <Button slot="increment" className={step}><PlusIcon /></Button>
        </Group>
      </Field>
    </AriaNumberField>
  )
}
