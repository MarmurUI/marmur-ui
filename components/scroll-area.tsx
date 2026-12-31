"use client"

import { useEffect, useRef, type PointerEvent, type ReactNode, type RefObject } from "react"
import { cx } from "./cx"

const noNativeBar = ["[scrollbar-width:none]", "[&::-webkit-scrollbar]:hidden"]
const shortest = 24

/** Draws the thumb for an element that scrolls. The browser does the scrolling itself. */
function Scrollbar({ axis, target, className }: { axis: "x" | "y"; target: () => HTMLElement | null; className: string }) {
  const track = useRef<HTMLDivElement>(null)
  const thumb = useRef<HTMLDivElement>(null)
  const drag = useRef<{ from: number; scroll: number } | null>(null)
  const y = axis === "y"

  const measure = () => {
    const el = target()!
    const [view, full, scroll] = y ? [el.clientHeight, el.scrollHeight, el.scrollTop] : [el.clientWidth, el.scrollWidth, el.scrollLeft]
    const length = y ? track.current!.clientHeight : track.current!.clientWidth
    const size = Math.max(shortest, (length * view) / full)
    return { el, view, full, scroll, room: length - size, size, max: full - view }
  }

  useEffect(() => {
    const el = target()
    if (!el || !track.current) return
      const update = () => {
      if (!track.current || !thumb.current) return
      track.current.hidden = (y ? el.scrollHeight - el.clientHeight : el.scrollWidth - el.clientWidth) <= 1
      if (track.current.hidden) return
      const { size, scroll, max, room } = measure()
      const at = Math.min(1, Math.max(0, scroll / max)) * room
      thumb.current.style.cssText = y ? `height:${size}px;transform:translateY(${at}px)` : `width:${size}px;transform:translateX(${at}px)`
    }
    let rest = 0
    const onScroll = () => {
      update()
      track.current?.setAttribute("data-active", "")
      clearTimeout(rest)
      rest = window.setTimeout(() => track.current?.removeAttribute("data-active"), 800)
    }
    const sizes = new ResizeObserver(update)
    sizes.observe(el)
    for (const child of el.children) sizes.observe(child)
    el.addEventListener("scroll", onScroll, { passive: true })
    el.addEventListener("pointerenter", update)
    update()
    return () => {
      clearTimeout(rest)
      sizes.disconnect()
      el.removeEventListener("scroll", onScroll)
      el.removeEventListener("pointerenter", update)
    }
  }, [])

  const point = (e: PointerEvent) => (y ? e.clientY : e.clientX)
  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return
    e.preventDefault()
    const { el, scroll, view } = measure()
    if (e.target === thumb.current) {
      drag.current = { from: point(e), scroll }
      track.current!.setPointerCapture(e.pointerId)
      track.current!.setAttribute("data-dragging", "")
      return
    }
    // A press next to the thumb turns one page, like the system scrollbar
    const box = thumb.current!.getBoundingClientRect()
    const step = (point(e) < (y ? box.top : box.left) ? -1 : 1) * view * 0.9
    el.scrollBy({ [y ? "top" : "left"]: step, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })
  }
  const onPointerMove = (e: PointerEvent) => {
    if (!drag.current) return
    const { el, max, room } = measure()
    const next = drag.current.scroll + ((point(e) - drag.current.from) * max) / room
    if (y) el.scrollTop = next
    else el.scrollLeft = next
  }
  const stop = () => {
    drag.current = null
    track.current?.removeAttribute("data-dragging")
  }

  return (
    // The top-layer mark keeps the bar alive around an open modal: React Aria turns off everything else outside it
    <div ref={track} aria-hidden="true" data-react-aria-top-layer="true" data-scrollbar={axis} hidden onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={stop} onPointerCancel={stop}
      className={cx("group/bar touch-none select-none pointer-coarse:pointer-events-none", y ? "inset-y-1 right-0 w-2.5" : "inset-x-1 bottom-0 h-2.5", className)}>
      <div ref={thumb} className={cx("flex items-center justify-center", y ? "w-full" : "h-full")}>
        <span className={cx("pointer-events-none rounded-full bg-(--color-border-primary) transition-[width,height,background-color] duration-100 group-hover/bar:bg-(--color-border-primary_hover) group-data-dragging/bar:bg-(--color-border-primary_hover) forced-colors:bg-[CanvasText]",
          y ? "h-full w-1 group-hover/bar:w-1.5 group-data-dragging/bar:w-1.5" : "h-1 w-full group-hover/bar:h-1.5 group-data-dragging/bar:h-1.5")} />
      </div>
    </div>
  )
}

export interface ScrollAreaProps {
  children: ReactNode
  /** Size of the area: a height, a maximum height, or flex-1 in a column */
  className?: string
  /** Layout and padding of what scrolls */
  contentClassName?: string
  /** Names the area and lets the keyboard reach it. Needed when nothing inside takes focus. */
  "aria-label"?: string
  /** Keeps the page still when the area reaches its end */
  contain?: boolean
  /** The part that scrolls, to move it from code */
  viewRef?: RefObject<HTMLDivElement | null>
}

/** Scrolls like any part of a page. Only the bar is ours: thin, above the content, visible on hover and while scrolling. */
export function ScrollArea({ children, className, contentClassName, contain, viewRef, "aria-label": label }: ScrollAreaProps) {
  const own: RefObject<HTMLDivElement | null> = useRef(null)
  const view = viewRef ?? own
  const bar = "absolute z-10 opacity-0 transition-opacity duration-150 group-hover/scroll:opacity-100 group-has-focus-visible/scroll:opacity-100 data-active:opacity-100 data-dragging:opacity-100"
  return (
    <div className={cx("group/scroll relative flex min-h-0 min-w-0 flex-col overflow-hidden", className)}>
      <div ref={view} {...(label && { role: "region", "aria-label": label, tabIndex: 0 })}
        className={cx("focus-ring -outline-offset-2! min-h-0 flex-1 overflow-auto rounded-[inherit]", contain && "overscroll-contain", ...noNativeBar)}>
        <div className={contentClassName}>{children}</div>
      </div>
      <Scrollbar axis="y" target={() => view.current} className={bar} />
      <Scrollbar axis="x" target={() => view.current} className={bar} />
    </div>
  )
}
