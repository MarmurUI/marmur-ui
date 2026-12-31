import { cx } from "./cx"

/* Arrows and Enter are drawings, so they take the color of icons. Letters and ⌘ are text. */
const isSign = (key: string) => /^[←↑→↓↵]$/.test(key)

export function Kbd({ children }: { children: string }) {
  return <kbd className={cx("inline-flex h-(--size-control-xs) items-center rounded-sm border border-secondary bg-primary px-1.5 font-sans text-xs", isSign(children) ? "text-fg-tertiary" : "text-tertiary")}>{children}</kbd>
}
