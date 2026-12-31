"use client"

import { Button, Label, Link, Tag as AriaTag, TagGroup as AriaTagGroup, TagList, type TagGroupProps as AriaTagGroupProps, type TagListProps, type TagProps as AriaTagProps } from "react-aria-components"
import { createContext, useContext, type ReactNode } from "react"
import { cx } from "./cx"
import { CloseIcon, ExternalIcon } from "./icons"

export type TagSize = "md" | "sm"
const sizes = {
  md: "h-(--size-control-md) gap-1.5 rounded-control-md px-2.5 text-sm [&>svg]:size-4",
  sm: "h-(--size-control-sm) gap-1 rounded-control-sm px-1.5 text-xs [&>svg]:size-3.5",
}
const look = "focus-ring inline-flex shrink-0 items-center border border-secondary bg-primary dark:bg-tertiary font-semibold whitespace-nowrap text-secondary transition-colors duration-100 select-none [&>svg]:shrink-0 [&>svg]:text-fg-tertiary"
const live = "cursor-pointer hover:border-primary hover:bg-secondary dark:hover:bg-quaternary hover:text-primary"
const Size = createContext<TagSize>("sm")

export interface TagGroupProps extends Omit<AriaTagGroupProps, "className" | "children">, Pick<TagListProps<object>, "children" | "renderEmptyState"> {
  label?: ReactNode
  size?: TagSize
}

/** A set of tags. The arrow keys move between them, Delete removes one. */
export function TagGroup({ label, size = "sm", children, renderEmptyState, ...props }: TagGroupProps) {
  return (
    <Size value={size}>
      <AriaTagGroup {...props} className="flex flex-col gap-1.5">
        {label && <Label className="text-sm font-semibold text-secondary">{label}</Label>}
        <TagList renderEmptyState={renderEmptyState} className="flex flex-wrap gap-2">{children}</TagList>
      </AriaTagGroup>
    </Size>
  )
}

export function Tag({ children, ...props }: Omit<AriaTagProps, "className" | "children"> & { children: ReactNode }) {
  const size = useContext(Size)
  return (
    <AriaTag textValue={typeof children === "string" ? children : undefined} {...props}
      className={({ selectionMode, isSelected, isDisabled, allowsRemoving }) => cx(look, sizes[size], selectionMode !== "none" && live, isSelected && "border-brand! bg-brand-tertiary! text-brand-secondary!", allowsRemoving && "pr-0.5", isDisabled && "cursor-not-allowed text-quaternary! dark:bg-transparent! [&>svg]:text-current!")}>
      {({ allowsRemoving }) => <>
        {children}
        {allowsRemoving && <Button slot="remove" aria-label="Remove" className={cx("focus-ring flex cursor-pointer items-center justify-center rounded-xs text-fg-tertiary hover:text-fg-secondary", size === "md" ? "size-6" : "size-5")}><CloseIcon width={14} height={14} /></Button>}
      </>}
    </AriaTag>
  )
}

/** A tag that opens a page. An arrow marks a page on another site. */
export function TagLink({ size = "sm", href, children }: { size?: TagSize; href: string; children: ReactNode }) {
  const away = /^https?:/.test(href)
  return <Link href={href} target={away ? "_blank" : undefined} rel={away ? "noreferrer" : undefined} className={cx(look, live, sizes[size])}>{children}{away && <ExternalIcon className="size-3!" />}</Link>
}
