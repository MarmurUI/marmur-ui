"use client"

import { useState } from "react"
import { Button, type ButtonProps } from "./button"
import { cx } from "./cx"
import { ArrowLeftIcon, ArrowRightIcon } from "./icons"

export interface PaginationProps {
  /** How many pages there are */
  total: number
  page?: number
  defaultPage?: number
  onChange?: (page: number) => void
  size?: "lg" | "md" | "sm"
  /** Shows "Page 2 of 10" in place of the numbers. On a narrow screen it does so by itself. */
  compact?: boolean
  isDisabled?: boolean
  "aria-label"?: string
}

/** First, last, the current page and its neighbors. The row always has the same number of places, so the buttons do not jump. */
function placesOf(page: number, total: number): (number | "start" | "end")[] {
  const range = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => from + i)
  if (total <= 7) return range(1, total)
  if (page <= 4) return [...range(1, 5), "end", total]
  if (page >= total - 3) return [1, "start", ...range(total - 4, total)]
  return [1, "start", page - 1, page, page + 1, "end", total]
}

const wide = { lg: "min-w-(--size-control-lg)", md: "min-w-(--size-control-md)", sm: "min-w-(--size-control-sm)" }

export function Pagination({ total, page, defaultPage = 1, onChange, size = "md", compact, isDisabled, "aria-label": label = "Pages" }: PaginationProps) {
  const [own, setOwn] = useState(defaultPage)
  const current = Math.min(Math.max(page ?? own, 1), Math.max(total, 1))
  const go = (to: number) => { setOwn(to); onChange?.(to) }
  const step: ButtonProps = { variant: "tertiary", size, iconOnly: true }
  return (
    <nav aria-label={label} className="@container w-full">
      <div className="flex items-center justify-center gap-1">
        <Button {...step} aria-label="Previous page" isDisabled={isDisabled || current <= 1} onPress={() => go(current - 1)}><ArrowLeftIcon /></Button>
        <p className={cx("px-3 text-sm text-tertiary tabular-nums", !compact && "@sm:hidden")}>Page <span className="font-semibold text-primary">{current}</span> of {total}</p>
        {!compact && (
          <ol className="mx-1 flex gap-1 @max-sm:hidden">
            {placesOf(current, total).map((place) => (
              <li key={place}>
                {typeof place === "string"
                  ? <span aria-hidden="true" className={cx("grid h-full place-items-center text-sm text-tertiary", wide[size])}>…</span>
                  : <Button variant={place === current ? "secondary" : "quaternary"} look="flat" size={size} aria-label={`Page ${place}`} aria-current={place === current ? "page" : undefined} isDisabled={isDisabled} onPress={() => go(place)} className={cx("px-1.5! tabular-nums", wide[size])}>{place}</Button>}
              </li>
            ))}
          </ol>
        )}
        <Button {...step} aria-label="Next page" isDisabled={isDisabled || current >= total} onPress={() => go(current + 1)}><ArrowRightIcon /></Button>
      </div>
    </nav>
  )
}
