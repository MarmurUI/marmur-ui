"use client"

import { useRef, useState, type ReactNode } from "react"
import { Button, type ControlSize } from "./button"
import { cx } from "./cx"
import { CheckIcon, CopyIcon } from "./icons"
import { ScrollArea } from "./scroll-area"
import { Tooltip } from "./tooltip"

const token = /("(?:[^"\\]|\\.)*")|(<\/?[A-Z]\w*|<\/?[a-z]\w*|\/?>)|([a-zA-Z-]+)(?==)/g

/** Colored JSX without a frame. Tags stand out, strings step back. */
export function Code({ children }: { children: string }) {
  const parts = []
  let last = 0
  for (const m of children.matchAll(token)) {
    parts.push(children.slice(last, m.index))
    parts.push(<span key={m.index} className={m[1] ? "text-brand-tertiary dark:text-info-primary" : m[2] ? "font-semibold text-primary" : "text-tertiary"}>{m[0]}</span>)
    last = m.index + m[0].length
  }
  parts.push(children.slice(last))
  return (
    <ScrollArea aria-label="Code" className="w-full rounded-[inherit]">
      <pre className="w-fit min-w-full p-5 font-mono text-sm leading-6 text-secondary"><code>{parts}</code></pre>
    </ScrollArea>
  )
}

const labels = { idle: "Copy", done: "Copied", failed: "Could not copy" }

/** Copies a text and says for a moment how it went. */
export function useCopy(text: string) {
  const [state, setState] = useState<keyof typeof labels>("idle")
  const timer = useRef(0)
  const copy = async () => {
    clearTimeout(timer.current)
    try {
      await navigator.clipboard.writeText(text)
      setState("done")
    } catch {
      setState("failed")
    }
    timer.current = window.setTimeout(() => setState("idle"), 1600)
  }
  return { copy, state, label: labels[state] }
}

/** An icon only. The check and the tooltip say what happened. */
export function CopyButton({ text, size = "md", label = labels.idle }: { text: string; size?: ControlSize; /** For screen readers, when there are several on a page */ label?: string }) {
  const { copy, state } = useCopy(text)
  return (
    <>
      <Tooltip content={labels[state]} stay>
        <Button variant="quaternary" size={size} iconOnly aria-label={label} onPress={copy}>{state === "done" ? <CheckIcon /> : <CopyIcon />}</Button>
      </Tooltip>
      <span role="status" className="sr-only">{state === "idle" ? "" : labels[state]}</span>
    </>
  )
}

const shown = 8

/** The code in a frame. Long code fades out at the bottom until you ask for the rest. */
export function CodeArea({ children, whole }: { children: string; /** Never cut */ whole?: boolean }) {
  const [open, setOpen] = useState(false)
  const lines = children.split("\n")
  const long = !whole && lines.length > shown + 2
  return (
    <div className="relative w-full min-w-0 overflow-hidden rounded-xl border border-tertiary bg-secondary text-left">
      <Code>{long && !open ? lines.slice(0, shown).join("\n") : children}</Code>
      {long && !open && <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-bg-secondary from-25% to-transparent" />}
      {long && (
        <div className={open ? "flex justify-center pb-4" : "absolute inset-x-0 bottom-4 flex justify-center"}>
          <Button variant="tertiary" size="md" aria-expanded={open} onPress={() => setOpen(!open)}>{open ? "Show Less" : "Show More"}</Button>
        </div>
      )}
    </div>
  )
}

export function CodeBlock({ title, children, className, whole }: { title?: ReactNode; children: string; className?: string; /** Never cut */ whole?: boolean }) {
  return (
    <div className={cx("flex w-full min-w-0 flex-col gap-2 text-left", className)}>
      <div className="flex items-center justify-between gap-4">
        <span className="text-sm text-tertiary">{title}</span>
        <CopyButton text={children} />
      </div>
      <CodeArea whole={whole}>{children}</CodeArea>
    </div>
  )
}
