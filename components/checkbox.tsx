"use client"

import type { ReactNode } from "react"
import { Checkbox as AriaCheckbox, type CheckboxProps as AriaCheckboxProps } from "react-aria-components"
import { cx } from "./cx"
import { CheckIcon, MinusIcon } from "./icons"

export interface CheckboxProps extends Omit<AriaCheckboxProps, "className" | "children"> {
  children?: ReactNode
  hint?: ReactNode
}

export function Checkbox({ children, hint, ...props }: CheckboxProps) {
  return (
    <AriaCheckbox {...props} className="group flex cursor-pointer items-start gap-3 text-left data-[disabled]:cursor-not-allowed">
      {({ isIndeterminate, isSelected }) => (
        <>
          <span
            className={cx(
              "mt-[3px] grid size-(--size-control-2xs) shrink-0 place-items-center rounded-sm outline-2 outline-offset-2 outline-transparent transition-colors duration-100 group-data-[focus-visible]:outline-focus-ring",
              isSelected || isIndeterminate
                ? "bg-brand-primary text-fg-on-brand-primary group-data-[hovered]:bg-brand-primary_hover"
                : "border border-primary bg-primary group-data-[hovered]:border-primary_hover",
              "group-data-[disabled]:border-secondary group-data-[disabled]:bg-tertiary group-data-[disabled]:text-quaternary",
            )}
          >
            {isIndeterminate ? <MinusIcon width={12} /> : isSelected ? <CheckIcon width={12} /> : null}
          </span>
          {children && <OptionText hint={hint}>{children}</OptionText>}
        </>
      )}
    </AriaCheckbox>
  )
}

/** Name of a setting and the line under it. Shared by checkbox and switch. */
export function OptionText({ children, hint }: { children: ReactNode; hint?: ReactNode }) {
  return (
    <span className="flex flex-1 flex-col gap-0.5">
      <span className="text-md font-semibold text-primary group-data-[disabled]:text-quaternary">{children}</span>
      {hint && <span className="text-sm text-tertiary group-data-[disabled]:text-quaternary">{hint}</span>}
    </span>
  )
}
