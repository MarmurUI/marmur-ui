"use client"

import { createContext, useContext, type ReactNode } from "react"
import { Radio as AriaRadio, RadioGroup as AriaRadioGroup, type RadioGroupProps as AriaRadioGroupProps, type RadioProps as AriaRadioProps } from "react-aria-components"
import { OptionText } from "./checkbox"
import { cx } from "./cx"
import { Field, fieldRoot, type FieldProps } from "./field"

export type RadioVariant = "plain" | "card"
const Variant = createContext<RadioVariant>("plain")

export interface RadioGroupProps extends Omit<AriaRadioGroupProps, "className" | "children">, Pick<FieldProps, "label" | "hint" | "errorMessage"> {
  /** A card has a border around the option, and all of it can be pressed. */
  variant?: RadioVariant
  children: ReactNode
}

export function RadioGroup({ label, hint, errorMessage, variant = "plain", children, ...props }: RadioGroupProps) {
  return (
    <AriaRadioGroup {...props} className={cx(fieldRoot, "gap-3!")}>
      <Field label={label} hint={hint} errorMessage={errorMessage}>
        <Variant value={variant}>
          <div className={cx("flex", props.orientation === "horizontal" ? "flex-wrap gap-x-6 gap-y-3" : "flex-col", variant === "card" ? "gap-2!" : "gap-3")}>{children}</div>
        </Variant>
      </Field>
    </AriaRadioGroup>
  )
}

export interface RadioProps extends Omit<AriaRadioProps, "className" | "children"> {
  children?: ReactNode
  hint?: ReactNode
}

/* The border of a chosen card is 2 wide without moving the text: one from the border, one from the shadow */
const card =
  "flex-1 rounded-xl border border-secondary bg-primary_alt p-4 transition duration-100 " +
  "data-[hovered]:border-primary data-[selected]:border-brand data-[selected]:shadow-[inset_0_0_0_1px_var(--color-border-brand)] " +
  "data-[disabled]:border-tertiary! data-[disabled]:shadow-none! group-data-[invalid]/field:border-error"

export function Radio({ children, hint, ...props }: RadioProps) {
  const isCard = useContext(Variant) === "card"
  return (
    <AriaRadio {...props} className={cx("group flex cursor-pointer items-start gap-3 text-left data-[disabled]:cursor-not-allowed", isCard && card)}>
      <span
        className={cx(
          "mt-[3px] grid size-(--size-control-2xs) shrink-0 place-items-center rounded-full border border-primary bg-primary outline-2 outline-offset-2 outline-transparent transition-colors duration-100",
          "group-data-[focus-visible]:outline-focus-ring group-data-[hovered]:border-primary_hover group-data-[invalid]:border-error",
          "group-data-[selected]:border-transparent group-data-[selected]:bg-brand-primary group-data-[selected]:group-data-[hovered]:bg-brand-primary_hover",
          "group-data-[disabled]:border-secondary! group-data-[disabled]:bg-tertiary!",
        )}
      >
        <span className="size-1.5 scale-0 rounded-full bg-fg-on-brand-primary transition-transform duration-150 ease-out group-data-[selected]:scale-100 group-data-[disabled]:bg-fg-quaternary" />
      </span>
      {children && <OptionText hint={hint}>{children}</OptionText>}
    </AriaRadio>
  )
}
