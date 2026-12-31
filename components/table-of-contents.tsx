"use client"

import { useEffect, useRef, useState } from "react"
import { cx } from "./cx"

export interface TableOfContentsProps {
  title?: string
  /** Sections in page order. The id is the id of the section on the page. */
  items: { id: string; title: string; /** A part of the section above it */ nested?: boolean }[]
}

/* What scrolls the element: a part of the page or the page itself */
const scrollerOf = (el?: Element | null) => {
  for (let at = el?.parentElement; at && at !== document.body; at = at.parentElement) if (/auto|scroll/.test(getComputedStyle(at).overflowY)) return at
  return document.documentElement
}

/** Follows the page as it scrolls and marks the section you are reading. */
export function TableOfContents({ title = "On this page", items }: TableOfContentsProps) {
  const [active, setActive] = useState(items[0]?.id)
  const ids = items.map((i) => i.id).join(" ")
  useEffect(() => {
    const update = () => {
      const page = scrollerOf(document.getElementById(items[0]?.id))
      const atEnd = page.scrollTop > 0 && page.clientHeight + page.scrollTop >= page.scrollHeight - 4
      const passed = items.filter((i) => (document.getElementById(i.id)?.getBoundingClientRect().top ?? Infinity) < 160)
      setActive((atEnd ? items : passed).at(-1)?.id ?? items[0]?.id)
    }
    update()
    // Captured, because the scroll of a part of the page does not reach the window
    addEventListener("scroll", update, { passive: true, capture: true })
    return () => removeEventListener("scroll", update, { capture: true })
  }, [ids])
  // In a list longer than the screen, keep the current section in view
  const nav = useRef<HTMLElement>(null)
  useEffect(() => {
    const row = nav.current?.querySelector("[aria-current]")
    const list = scrollerOf(nav.current)
    // Only a list that scrolls apart from the text
    if (!row || list.contains(document.getElementById(active))) return
    const a = row.getBoundingClientRect(), b = list.getBoundingClientRect()
    if (a.top < b.top + 32) list.scrollTop += a.top - b.top - 64
    else if (a.bottom > b.bottom - 32) list.scrollTop += a.bottom - b.bottom + 64
  }, [active])
  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })
  return (
    <nav ref={nav} aria-label={title} className="flex flex-col text-left">
      <p className="pb-2 text-sm font-semibold text-primary">{title}</p>
      {items.map((i) => (
        <button key={i.id} type="button" aria-current={active === i.id ? "location" : undefined} onClick={() => go(i.id)}
          className={cx("focus-ring -outline-offset-2! border-l py-1.5 text-left text-sm transition-colors duration-100", i.nested ? "pl-8" : "pl-4", active === i.id ? "border-brand text-primary" : "border-tertiary text-tertiary hover:text-secondary")}>
          {i.title}
        </button>
      ))}
    </nav>
  )
}
