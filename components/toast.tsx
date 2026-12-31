"use client"

import type { ReactNode } from "react"
import { flushSync } from "react-dom"
import { Text, UNSTABLE_Toast as AriaToast, UNSTABLE_ToastContent as ToastContent, UNSTABLE_ToastQueue as ToastQueue, UNSTABLE_ToastRegion as AriaToastRegion } from "react-aria-components"
import { Button } from "./button"
import { cx } from "./cx"
import { CircleAlertIcon, CircleCheckIcon, CloseIcon } from "./icons"

export interface ToastOptions {
  title: ReactNode
  description?: ReactNode
  /** The color of the icon. Without it there is no icon. */
  color?: "info" | "success" | "warning" | "error"
  /** One button, for example Undo. A press also closes the message. */
  action?: { label: string; onPress: () => void }
  /** Milliseconds on the screen. 0 keeps it until it is closed. */
  timeout?: number
}

const icons = { info: "text-fg-info-primary", success: "text-fg-success-primary", warning: "text-fg-warning-primary", error: "text-fg-error-primary" }

/* The browser moves the messages to their new places by itself. Only the messages take part, the page stays as it is */
const queue = new ToastQueue<ToastOptions>({
  maxVisibleToasts: 3,
  wrapUpdate: (update) => {
    if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return update()
    try {
      // Two messages in a row: the browser drops the first movement and says so, which is fine
      document.startViewTransition({ update: () => flushSync(update), types: ["toast"] }).ready.catch(() => {})
    } catch {
      update()
    }
  },
})

/** Shows a message and returns a function that closes it. An error and a message with a button stay until they are closed. */
export function toast(options: ToastOptions) {
  const timeout = options.timeout ?? (options.color === "error" || options.action ? 0 : 5000)
  const key = queue.add(options, timeout ? { timeout } : undefined)
  return () => queue.close(key)
}

/** The corner where the messages appear. Put it in the app once. */
export function ToastRegion() {
  return (
    <AriaToastRegion queue={queue} className="fixed right-4 bottom-4 z-60 flex w-90 max-w-[calc(100vw-2rem)] flex-col-reverse gap-2 rounded-xl outline-2 outline-offset-2 outline-transparent data-[focus-visible]:outline-focus-ring">
      {({ toast: item }) => (
        <AriaToast toast={item} style={{ viewTransitionName: item.key, viewTransitionClass: "toast" }} className="focus-ring rounded-xl">
          <ToastPanel {...item.content} />
        </AriaToast>
      )}
    </AriaToastRegion>
  )
}

/** The look of a message. */
export function ToastPanel({ title, description, color, action }: ToastOptions) {
  const Icon = color === "success" ? CircleCheckIcon : CircleAlertIcon
  return (
    <div className="flex w-full items-start gap-3 rounded-xl border border-secondary_alt bg-primary_alt p-3 pl-4 text-left shadow-lg">
      {color && <Icon className={cx("mt-0.5 size-5 shrink-0", icons[color])} />}
      <ToastContent className="flex min-w-0 flex-1 flex-col gap-0.5 py-0.5 text-sm">
        <Text slot="title" className="font-semibold text-primary">{title}</Text>
        {description && <Text slot="description" className="text-tertiary">{description}</Text>}
      </ToastContent>
      {action && <Button slot="close" aria-label={action.label} size="sm" variant="tertiary" onPress={action.onPress}>{action.label}</Button>}
      <Button slot="close" size="sm" variant="quaternary" iconOnly aria-label="Close"><CloseIcon /></Button>
    </div>
  )
}
