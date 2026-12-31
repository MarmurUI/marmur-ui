"use client"

import { Children, createContext, isValidElement, useContext } from "react"
import { Button as AriaButton, Link as AriaLink, type ButtonProps as AriaButtonProps } from "react-aria-components"
import { cx } from "./cx"
import { Spinner } from "./spinner"

export type ButtonVariant = "primary" | "secondary" | "tertiary" | "quaternary" | "link"
export type ButtonLook = "raised" | "flat" | "gradient"
export type ControlSize = "lg" | "md" | "sm"
export type ButtonSize = ControlSize | "xs" | "2xs"

export interface ButtonStyle {
  variant?: ButtonVariant
  size?: ButtonSize
  destructive?: boolean
  /** Square button. Needs an aria-label. */
  iconOnly?: boolean
  /** Side of the icon next to the text. Button finds it by itself. */
  icon?: "start" | "end"
  /** As wide as the place it is in. */
  fullWidth?: boolean
}

export interface ButtonProps extends Omit<AriaButtonProps, "className">, ButtonStyle {
  className?: string
  /** Gradient by default. Raised keeps only the small shadow, flat has neither. For primary, secondary and tertiary. */
  look?: ButtonLook
  /** Opens a page: the button becomes a link and keeps its look. */
  href?: string
  target?: string
}

/** Variant, size and look for every button inside a ButtonGroup */
export const ButtonGroupContext = createContext<Pick<ButtonStyle, "variant" | "size"> & { look?: ButtonLook }>({})

const sizes = {
  lg: "h-(--size-control-lg) gap-2 rounded-control-lg text-md [&>svg]:size-5",
  md: "h-(--size-control-md) gap-1.5 rounded-control-md text-sm [&>svg]:size-4",
  sm: "h-(--size-control-sm) gap-1 rounded-control-sm text-xs [&>svg]:size-4",
  xs: "h-(--size-control-xs) gap-0.5 rounded-sm text-xs [&>svg]:size-3.5",
  "2xs": "h-(--size-control-2xs) gap-0.5 rounded-sm text-3xs [&>svg]:size-3",
}
/* Text only: the same on both sides. With an icon, its side gets less */
const padding = {
  text: { lg: "px-4", md: "px-3", sm: "px-2", xs: "px-1.5", "2xs": "px-1" },
  start: { lg: "pr-4 pl-3", md: "pr-3 pl-2.5", sm: "pr-2 pl-1.5", xs: "pr-1.5 pl-1", "2xs": "pr-1 pl-0.5" },
  end: { lg: "pr-3 pl-4", md: "pr-2.5 pl-3", sm: "pr-1.5 pl-2", xs: "pr-1 pl-1.5", "2xs": "pr-0.5 pl-1" },
}
/* A link button is as tall as its text and has no space around it. It has no underline: only Link has one, because it opens a page */
const bare = { lg: "gap-1.5 text-md [&>svg]:size-5", md: "gap-1 text-sm [&>svg]:size-4", sm: "gap-1 text-xs [&>svg]:size-4", xs: "gap-0.5 text-xs [&>svg]:size-3.5", "2xs": "gap-0.5 text-3xs [&>svg]:size-3" }
const square = { lg: "w-(--size-control-lg)", md: "w-(--size-control-md)", sm: "w-(--size-control-sm)", xs: "w-(--size-control-xs)", "2xs": "w-(--size-control-2xs)" }

/* A button that is off: filled, outlined or plain, always with the text of a placeholder */
const off = {
  primary: "disabled:bg-tertiary!",
  secondary: "disabled:border-secondary! disabled:bg-tertiary!",
  tertiary: "disabled:border-secondary! disabled:bg-primary! dark:disabled:bg-transparent!",
  quaternary: "disabled:bg-transparent!",
  link: "",
}
/* The level is the fill and the border. Shadow and gradient are the look, see data-buttons in styles.css: the first three levels have the same ones. In dark a black shadow is not visible, so a raised button has a light top edge.
   The border of tertiary is the border of a field, so the two match when they stand side by side */
const variants = {
  primary: "bg-brand-primary text-on-brand-primary hover:bg-brand-primary_hover buttons-raised:shadow-xs-skeuomorphic buttons-gradient:from-bg-brand-primary buttons-gradient:to-bg-brand-primary_hover",
  secondary: "border border-secondary bg-tertiary text-secondary hover:border-primary hover:bg-quaternary hover:text-primary [&>svg]:text-fg-tertiary buttons-raised:shadow-xs dark:buttons-raised:shadow-[inset_0_1px_0_var(--color-bg-quaternary)] buttons-gradient:from-bg-tertiary buttons-gradient:to-bg-quaternary buttons-gradient:to-200% dark:buttons-gradient:from-bg-quaternary dark:buttons-gradient:from-[-100%] dark:buttons-gradient:to-bg-tertiary dark:buttons-gradient:to-100%",
  /* One step quieter than secondary. In dark bg-primary is the page itself, so the fill is bg-secondary there */
  tertiary: "border border-secondary bg-primary text-secondary hover:border-primary hover:bg-secondary hover:text-primary dark:bg-secondary dark:hover:bg-tertiary [&>svg]:text-fg-tertiary buttons-raised:shadow-xs dark:buttons-raised:shadow-[inset_0_1px_0_var(--color-bg-tertiary)] buttons-gradient:from-bg-primary buttons-gradient:to-bg-secondary dark:buttons-gradient:from-bg-tertiary",
  quaternary: "text-tertiary hover:bg-tertiary dark:hover:bg-quaternary hover:text-secondary [&>svg]:text-fg-tertiary hover:[&>svg]:text-fg-secondary",
  link: "rounded-xs text-brand-secondary hover:text-brand-secondary_hover",
}
const destructives = {
  primary: "bg-error-primary text-white hover:bg-error-primary_hover buttons-raised:shadow-xs-skeuomorphic buttons-gradient:from-bg-error-primary buttons-gradient:to-bg-error-primary_hover",
  secondary: "border border-error_subtle bg-error-tertiary text-error-primary hover:bg-error-secondary hover:text-error-primary_hover buttons-raised:shadow-xs dark:buttons-raised:shadow-[inset_0_1px_0_var(--color-bg-error-secondary)] buttons-gradient:from-bg-error-tertiary buttons-gradient:to-bg-error-secondary dark:buttons-gradient:from-bg-error-secondary dark:buttons-gradient:to-bg-error-tertiary",
  tertiary: "border border-error_subtle bg-primary text-error-primary hover:bg-error-tertiary hover:text-error-primary_hover dark:bg-secondary dark:hover:bg-error-tertiary buttons-raised:shadow-xs dark:buttons-raised:shadow-[inset_0_1px_0_var(--color-bg-tertiary)] buttons-gradient:from-bg-primary buttons-gradient:to-bg-secondary dark:buttons-gradient:from-bg-tertiary dark:buttons-gradient:to-bg-secondary",
  quaternary: "text-error-primary hover:bg-error-tertiary hover:text-error-primary_hover",
  link: "rounded-xs text-error-primary hover:text-error-primary_hover",
}
/* From one step of the background to the next. Under the pointer the fill is even */
const gradient = "buttons-gradient:bg-linear-to-b buttons-gradient:hover:bg-none"

export const buttonClass = ({ variant = "primary", size = "lg", destructive, iconOnly, icon, fullWidth }: ButtonStyle = {}) =>
  cx(
    "focus-ring inline-flex shrink-0 items-center justify-center font-semibold whitespace-nowrap transition-colors duration-100 select-none disabled:cursor-not-allowed disabled:text-quaternary! disabled:[&>svg]:text-current! disabled:bg-none! disabled:shadow-none! [&>svg]:shrink-0",
    variant === "link" ? bare[size] : [sizes[size], iconOnly ? square[size] : padding[icon ?? "text"][size]].join(" "),
    (destructive ? destructives : variants)[variant],
    variant !== "quaternary" && variant !== "link" && gradient,
    off[variant],
    fullWidth && "w-full",
  )

/** Icons are components, text is a string or a plain tag */
const isIcon = (child: unknown) => isValidElement(child) && typeof child.type !== "string"
const iconSide = (children: ButtonProps["children"]) => {
  const parts = typeof children === "function" ? [] : Children.toArray(children)
  return parts.length < 2 ? undefined : isIcon(parts[0]) ? "start" : isIcon(parts.at(-1)) ? "end" : undefined
}

/** The spinner takes the place of the icon. Without an icon it covers the text, so the button keeps its width. */
const pending = (children: ButtonProps["children"], iconOnly: boolean | undefined, size: ButtonSize) => {
  if (typeof children === "function") return children
  const spinner = cx(size === "2xs" ? "size-3" : size === "xs" ? "size-3.5" : size !== "lg" && "size-4"), parts = Children.toArray(children)
  if (iconOnly) return <Spinner className={spinner} />
  if (parts.length > 1 && parts.some(isIcon)) return parts.map((part, i) => (isIcon(part) ? <Spinner key={i} className={spinner} /> : part))
  return <><span className="opacity-0">{children}</span><Spinner className={cx("absolute", spinner)} /></>
}

export function Button({ destructive, iconOnly, icon, fullWidth, look, className, children, href, target, ...props }: ButtonProps) {
  const group = useContext(ButtonGroupContext)
  const variant = props.variant ?? group.variant, size = props.size ?? group.size ?? "lg"
  const styles = buttonClass({ variant, size, destructive, iconOnly, fullWidth, icon: icon ?? iconSide(children) })
  if (href && !props.isDisabled && typeof children !== "function") return <AriaLink href={href} target={target} data-look={look ?? group.look} aria-label={props["aria-label"]} className={cx(styles, "cursor-pointer", className)}>{children}</AriaLink>
  const { variant: _, size: __, ...rest } = props
  return <AriaButton {...rest} data-look={look ?? group.look} className={cx(styles, props.isPending && "relative cursor-progress", className)}>{props.isPending ? pending(children, iconOnly, size) : children}</AriaButton>
}
