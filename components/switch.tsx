"use client"

import type { ReactNode } from "react"
import { Switch as AriaSwitch, type SwitchProps as AriaSwitchProps } from "react-aria-components"
import { OptionText } from "./checkbox"

export interface SwitchProps extends Omit<AriaSwitchProps, "className" | "children"> {
  children?: ReactNode
  hint?: ReactNode
}

export function Switch({ children, hint, ...props }: SwitchProps) {
  return (
    <AriaSwitch {...props} className="group flex cursor-pointer items-start gap-3 text-left data-[disabled]:cursor-not-allowed">
      <span className="mt-[3px] flex h-(--size-control-2xs) w-7 shrink-0 rounded-full bg-quaternary p-0.5 outline-2 outline-offset-2 outline-transparent transition-colors duration-150 group-data-[focus-visible]:outline-focus-ring group-data-[hovered]:bg-quaternary_hover group-data-[selected]:bg-brand-primary group-data-[selected]:group-data-[hovered]:bg-brand-primary_hover group-data-[disabled]:bg-tertiary!">
        <span className="size-3 rounded-full bg-fg-white shadow-sm transition-transform duration-150 group-data-[selected]:translate-x-3 group-data-[selected]:bg-fg-on-brand-primary group-data-[disabled]:bg-fg-quaternary group-data-[disabled]:shadow-none" />
      </span>
      {children && <OptionText hint={hint}>{children}</OptionText>}
    </AriaSwitch>
  )
}
