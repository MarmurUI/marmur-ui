"use client"

import { Separator as AriaSeparator } from "react-aria-components"

export function Separator({ orientation = "horizontal" }: { orientation?: "horizontal" | "vertical" }) {
  return <AriaSeparator orientation={orientation} className={orientation === "vertical" ? "w-px self-stretch bg-border-tertiary" : "h-px w-full border-0 bg-border-tertiary"} />
}
