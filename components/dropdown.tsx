"use client"

import { composeRenderProps, Menu, MenuItem, MenuTrigger, Separator, type MenuItemProps, type MenuProps, type PopoverProps } from "react-aria-components"
import { cx } from "./cx"
import { CheckIcon } from "./icons"
import { row } from "./listbox"
import { Popover } from "./popover"

export const Dropdown = MenuTrigger

export function DropdownMenu({ placement, className = "min-w-52", ...props }: Omit<MenuProps<object>, "className"> & { placement?: PopoverProps["placement"]; /** Width of the menu */ className?: string }) {
  return (
    <Popover placement={placement} className={className}>
      <Menu {...props} className="outline-none" />
    </Popover>
  )
}

export function DropdownItem({ destructive, ...props }: Omit<MenuItemProps, "className"> & { destructive?: boolean }) {
  return (
    <MenuItem {...props} className={cx(row, destructive && "text-error-primary! [&>svg]:text-error-primary!")}>
      {composeRenderProps(props.children, (children, { isSelected }) => <>{children}{isSelected && <CheckIcon className="ml-auto text-fg-brand-primary!" />}</>)}
    </MenuItem>
  )
}

export const DropdownSeparator = () => <Separator className="-mx-1 my-1 h-px bg-border-secondary" />
