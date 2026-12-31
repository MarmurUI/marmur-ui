"use client"

import { ProgressBar } from "react-aria-components"
import { cx } from "./cx"

/** Something is going on and there is no telling how long. Takes the color of the text around it. */
export function Spinner({ className, "aria-label": label = "Loading" }: { className?: string; "aria-label"?: string }) {
  return (
    <ProgressBar isIndeterminate aria-label={label} className="contents">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true" className={cx("size-5 shrink-0 animate-spin motion-reduce:[animation-duration:3s]", className)}>
        <circle cx="12" cy="12" r="8" opacity="0.25" />
        <path d="M12 4a8 8 0 0 1 8 8" />
      </svg>
    </ProgressBar>
  )
}
