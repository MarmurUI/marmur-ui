"use client"

import type { ReactNode } from "react"
import { Autocomplete, Dialog, Header, Input, Menu, MenuItem, MenuSection, Modal, ModalOverlay, TextField, useFilter, type MenuItemProps, type ModalOverlayProps } from "react-aria-components"
import { Button } from "./button"
import { SearchIcon } from "./icons"
import { Kbd } from "./kbd"
import { ScrollArea } from "./scroll-area"

export interface CommandMenuProps extends Omit<ModalOverlayProps, "className" | "children"> {
  "aria-label": string
  placeholder?: string
  /** What is typed in the field, when you need to know it */
  query?: string
  onQueryChange?: (query: string) => void
  /** Shown when nothing matches */
  empty?: ReactNode
  /** Sections with items */
  children: ReactNode
}

const Key = ({ keys, children }: { keys: string[]; children: string }) => (
  <span className="flex items-center gap-1.5">{keys.map((k) => <Kbd key={k}>{k}</Kbd>)}<span>{children}</span></span>
)

/** A window with a search field and everything it can open. The field keeps the focus, the arrows move through the list. */
export function CommandMenu({ "aria-label": label, placeholder = "Search", query, onQueryChange, empty = "Nothing found.", children, ...props }: CommandMenuProps) {
  const { contains } = useFilter({ sensitivity: "base" })
  return (
    <ModalOverlay isDismissable {...props} className="fixed inset-0 z-50 flex items-start justify-center backdrop px-4 pt-4 sm:pt-[14vh]">
      <Modal className="w-full max-w-140 rounded-2xl border border-secondary_alt bg-primary_alt shadow-xl data-[entering]:animate-pop-in data-[exiting]:animate-pop-out">
        <Dialog aria-label={label} className="flex max-h-[min(30rem,calc(100dvh-2rem))] flex-col outline-none">
          <Autocomplete filter={contains} inputValue={query} onInputChange={onQueryChange}>
            <TextField aria-label={label} autoFocus className="flex h-14 shrink-0 items-center gap-3 border-b border-secondary pr-3 pl-5 text-fg-tertiary">
              <SearchIcon className="size-5 shrink-0" />
              <Input placeholder={placeholder} className="h-full min-w-0 flex-1 bg-transparent text-md text-primary outline-none placeholder:text-quaternary" />
              <Button slot="close" variant="quaternary" size="sm" aria-label="Close"><span className="pointer-coarse:hidden">Esc</span><span className="hidden pointer-coarse:inline">Close</span></Button>
            </TextField>
            <ScrollArea contain className="flex-1" contentClassName="p-2">
              <Menu aria-label={label} className="flex flex-col gap-3 outline-none" renderEmptyState={() => <p className="px-3 py-10 text-center text-sm text-tertiary">{empty}</p>}>
                {children}
              </Menu>
            </ScrollArea>
          </Autocomplete>
          <div className="flex shrink-0 gap-5 border-t border-secondary px-5 py-3 text-xs text-tertiary pointer-coarse:hidden">
            <Key keys={["↑", "↓"]}>to move</Key>
            <Key keys={["↵"]}>to open</Key>
          </div>
        </Dialog>
      </Modal>
    </ModalOverlay>
  )
}

export function CommandMenuSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <MenuSection className="flex flex-col">
      <Header className="px-3 pt-1 pb-1.5 text-xs font-semibold text-tertiary">{title}</Header>
      {children}
    </MenuSection>
  )
}

export interface CommandMenuItemProps extends Omit<MenuItemProps, "className" | "children" | "textValue"> {
  children: string
  /** Other words people may type to find it */
  keywords?: string
  /** On the right: a note or a shortcut */
  end?: ReactNode
}

export function CommandMenuItem({ children, keywords = "", end, ...props }: CommandMenuItemProps) {
  return (
    <MenuItem {...props} aria-label={children} textValue={`${children} ${keywords}`}
      className="flex h-(--size-control-lg) cursor-pointer scroll-my-2 items-center gap-2 rounded-lg px-3 text-sm text-secondary outline-none select-none data-[focused]:bg-tertiary data-[focused]:text-primary data-[hovered]:bg-tertiary data-[disabled]:cursor-not-allowed data-[disabled]:text-quaternary data-[disabled]:[&_span]:text-quaternary">
      <span className="flex-1 truncate">{children}</span>
      {end && <span className="shrink-0 text-xs text-tertiary">{end}</span>}
    </MenuItem>
  )
}
