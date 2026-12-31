"use client"

import { createContext, useContext, useEffect, useRef, type ReactNode } from "react"
import { Button, Disclosure, DisclosurePanel, Heading, Link, type LinkProps } from "react-aria-components"
import { cx } from "./cx"
import { ChevronRightIcon } from "./icons"
import { ScrollArea } from "./scroll-area"

/** The list scrolls on its own; the header stays in place. */
export function Sidebar({ "aria-label": label, header, children, className }: { "aria-label": string; header?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <div className={cx("flex min-h-0 flex-1 flex-col", className)}>
      {header && <div className="shrink-0 px-4 pb-3">{header}</div>}
      <nav aria-label={label} className="flex min-h-0 flex-1 flex-col">
        <ScrollArea contain className="flex-1" contentClassName="flex flex-col gap-5 px-4 pt-4 pb-8">{children}</ScrollArea>
      </nav>
    </div>
  )
}

export function SidebarSection({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-0.5">
      {title && <h2 className="px-3 pb-1 text-xs font-semibold text-primary">{title}</h2>}
      {children}
    </section>
  )
}

/** Items of a group stand after its line, under its name */
const InGroup = createContext(false)

export interface SidebarGroupProps {
  title: string
  /** Open at first. Use isExpanded to control it yourself. */
  defaultExpanded?: boolean
  isExpanded?: boolean
  onExpandedChange?: (isExpanded: boolean) => void
  children: ReactNode
}

/** A row that opens and closes the items under it. One level only: a group does not go inside a group. */
export function SidebarGroup({ title, children, ...props }: SidebarGroupProps) {
  return (
    <Disclosure {...props} className="flex shrink-0 flex-col">
      <Heading level={2} className="flex">
        <Button slot="trigger" className="group focus-ring -outline-offset-2! flex h-8 flex-1 cursor-pointer items-center gap-2 rounded-control-md px-3 text-left text-sm font-semibold text-primary transition-colors duration-100 hover:bg-tertiary dark:hover:bg-quaternary">
          <ChevronRightIcon className="size-4 shrink-0 text-fg-tertiary transition-transform duration-150 group-hover:text-fg-secondary motion-reduce:transition-none [[aria-expanded=true]>&]:rotate-90" />{title}
        </Button>
      </Heading>
      <DisclosurePanel className="h-(--disclosure-panel-height) overflow-clip transition-[height] duration-150 ease-out motion-reduce:transition-none">
        <InGroup value={true}>
          <div className="relative flex flex-col gap-0.5 pt-1">
            <span aria-hidden="true" className="absolute top-1 bottom-0 left-5 w-px bg-(--color-border-secondary)" />
            {children}
          </div>
        </InGroup>
      </DisclosurePanel>
    </Disclosure>
  )
}

export interface SidebarItemProps extends Omit<LinkProps, "className" | "children"> {
  /** The page that is open now */
  isCurrent?: boolean
  /** Steps back: the page exists but is not ready */
  quiet?: boolean
  children: ReactNode
}

export function SidebarItem({ isCurrent, quiet, children, ...props }: SidebarItemProps) {
  const ref = useRef<HTMLAnchorElement>(null)
  const inGroup = useContext(InGroup)
  // Only the list may move: the page itself stays where it is
  useEffect(() => {
    const item = ref.current
    const list = item?.closest("nav")?.querySelector<HTMLElement>(".overflow-auto")
    if (!isCurrent || !item || !list) return
    const reveal = () => {
      const [a, b] = [item.getBoundingClientRect(), list.getBoundingClientRect()]
      // Close to the start it goes all the way up, so the first name is not cut
      if (a.top < b.top + 32) list.scrollTop = list.scrollTop + a.top - b.top < 128 ? 0 : list.scrollTop + a.top - b.top - 64
      else if (a.bottom > b.bottom - 32) list.scrollTop += a.bottom - b.bottom + 64
    }
    reveal()
    // Once more when its group has finished opening: before that the list is shorter
    const later = setTimeout(reveal, 200)
    return () => clearTimeout(later)
  }, [isCurrent])
  return (
    <Link {...props} ref={ref} aria-current={isCurrent ? "page" : undefined}
      className={cx("focus-ring -outline-offset-2! flex h-8 shrink-0 cursor-pointer items-center gap-2 rounded-control-md pr-3 text-sm transition-colors duration-100 [&>svg]:shrink-0", inGroup ? "ml-7 pl-2" : "pl-3", isCurrent ? "bg-brand-tertiary font-semibold text-brand-secondary dark:bg-brand-tertiary/40 dark:text-(--color-fg-brand-primary)" : (quiet ? "text-quaternary " : "text-secondary ") + "hover:bg-tertiary dark:hover:bg-quaternary hover:text-secondary")}>
      {children}
    </Link>
  )
}
