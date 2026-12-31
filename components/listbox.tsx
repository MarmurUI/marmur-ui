"use client"

import type { ReactNode } from "react"
import { ListBox as AriaListBox, ListBoxItem as AriaListBoxItem, type ListBoxItemProps, type ListBoxProps } from "react-aria-components"
import { cx } from "./cx"
import { CheckIcon } from "./icons"

/* The panel and the row are shared by listbox, select and dropdown */
export const panel = "rounded-xl border border-secondary_alt bg-primary_alt p-1 shadow-lg outline-none"
export const row =
  "flex min-h-(--size-control-lg) cursor-pointer items-center gap-2 rounded-lg px-2 text-md text-secondary outline-none select-none " +
  "data-[focused]:bg-tertiary data-[hovered]:bg-tertiary data-[disabled]:cursor-not-allowed data-[disabled]:text-quaternary data-[disabled]:[&_span]:text-quaternary data-[disabled]:[&>svg]:text-current! [&>svg]:shrink-0 [&>svg]:text-fg-tertiary"

export function ListBox<T extends object>({ className, ...props }: Omit<ListBoxProps<T>, "className"> & { className?: string }) {
  return <AriaListBox {...props} className={cx("outline-none", className)} />
}

export function ListBoxItem({ children, detail, ...props }: Omit<ListBoxItemProps, "className" | "children"> & { children: ReactNode; detail?: string }) {
  return (
    <AriaListBoxItem textValue={typeof children === "string" ? [children, detail].filter(Boolean).join(" ") : undefined} {...props} className={row}>
      {({ isSelected }) => (
        <>
          <span className="flex-1 truncate">{children}{detail && <span data-detail="" className="ml-2 text-tertiary">{detail}</span>}</span>
          {isSelected && <CheckIcon className="text-fg-brand-primary!" />}
        </>
      )}
    </AriaListBoxItem>
  )
}
