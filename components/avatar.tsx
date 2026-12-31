"use client"

import { Children, createContext, useContext, useState, type ReactNode } from "react"
import { cx } from "./cx"
import { UserIcon } from "./icons"

export type AvatarSize = "lg" | "md" | "sm" | "xs"

export interface AvatarProps {
  /** Name of the person or the team. Its initials stand in for a missing picture. */
  name?: string
  src?: string
  size?: AvatarSize
  /** Round for a person, square for a team or a company. */
  shape?: "round" | "square"
  /** A green dot in the corner. */
  isOnline?: boolean
}

const sizes = {
  lg: "[--avatar:var(--size-control-lg)] [--avatar-radius:var(--radius-control-lg)] text-sm [&>svg]:size-5",
  md: "[--avatar:var(--size-control-md)] [--avatar-radius:var(--radius-control-md)] text-xs [&>svg]:size-4",
  sm: "[--avatar:var(--size-control-sm)] [--avatar-radius:var(--radius-control-sm)] text-3xs [&>svg]:size-3.5",
  xs: "[--avatar:var(--size-control-xs)] [--avatar-radius:var(--radius-sm)] text-4xs [&>svg]:size-3",
}
const GroupSize = createContext<AvatarSize | undefined>(undefined)

const initials = (name: string) => {
  const words = name.trim().split(/\s+/)
  return ((words[0]?.[0] ?? "") + (words.length > 1 ? words.at(-1)![0] : "")).toUpperCase()
}

/* The dot has a see-through gap around it, so it fits any background */
const dotCut = "[mask-image:radial-gradient(circle_calc(var(--dot)/2+2px)_at_calc(100%-var(--dot)/2)_calc(100%-var(--dot)/2),transparent_calc(100%-0.5px),black)]"

/* The quiet line on top keeps a light picture from melting into the page */
const face = "relative grid size-(--avatar) shrink-0 place-items-center overflow-hidden bg-tertiary font-semibold text-secondary select-none after:absolute after:inset-0 after:rounded-[inherit] after:border after:border-secondary [&>svg]:text-fg-tertiary"

export function Avatar({ name, src, size, shape = "round", isOnline }: AvatarProps) {
  const inGroup = useContext(GroupSize)
  const [broken, setBroken] = useState<string>()
  const hasPicture = src && src !== broken
  return (
    <span role="img" aria-label={[name ?? "Unknown person", isOnline && "online"].filter(Boolean).join(", ")} className={cx("relative inline-flex shrink-0 [--dot:max(calc(var(--avatar)*0.25),0.375rem)]", sizes[size ?? inGroup ?? "lg"])}>
      <span aria-hidden="true" className={cx(face, sizes[size ?? inGroup ?? "lg"], shape === "round" ? "rounded-full" : "rounded-(--avatar-radius)", isOnline && dotCut)}>
        {hasPicture ? <img src={src} alt="" onError={() => setBroken(src)} className="size-full object-cover" /> : name ? initials(name) : <UserIcon />}
      </span>
      {isOnline && <span className="absolute right-0 bottom-0 size-(--dot) rounded-full bg-fg-success-primary" />}
    </span>
  )
}

export interface AvatarGroupProps {
  size?: AvatarSize
  /** How many to show. The rest becomes a number. */
  max?: number
  /** The whole number of people, when not all of them are here. */
  total?: number
  "aria-label": string
  children: ReactNode
}

/* Every next one has a round cut for the one before it. The gap is see-through, so the group fits any background */
const cut = "[--overlap:calc(var(--avatar)*0.15)] not-first:-ml-(--overlap) not-first:[mask-image:radial-gradient(circle_calc(var(--avatar)/2+2px)_at_calc(var(--overlap)-var(--avatar)/2)_50%,transparent_calc(100%-0.5px),black)]"

export function AvatarGroup({ size = "lg", max, total, children, ...props }: AvatarGroupProps) {
  const people = Children.toArray(children)
  const shown = people.slice(0, max)
  const rest = (total ?? people.length) - shown.length
  return (
    <GroupSize value={size}>
      <ul {...props} className={cx("flex", sizes[size])}>
        {shown.map((person, i) => <li key={i} className={cx("flex", cut)}>{person}</li>)}
        {rest > 0 && <li className={cx("flex", cut)}><span className={cx(face, "rounded-full")}>+{rest}<span className="sr-only"> more</span></span></li>}
      </ul>
    </GroupSize>
  )
}
