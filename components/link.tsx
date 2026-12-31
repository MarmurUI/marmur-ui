"use client"

import { Link as AriaLink, type LinkProps as AriaLinkProps } from "react-aria-components"
import { cx } from "./cx"

export interface LinkProps extends Omit<AriaLinkProps, "className"> {
  /** primary has the brand color. secondary looks like the text around it. */
  variant?: "primary" | "secondary"
  className?: string
}

const variants = {
  primary: "font-semibold text-brand-secondary hover:text-brand-secondary_hover",
  /* Takes the color and the weight of the text. On hover it goes to the strongest level: the level of the text is not known here */
  secondary: "hover:text-primary",
}

export function Link({ variant = "primary", className, ...props }: LinkProps) {
  return <AriaLink {...props} className={cx("focus-ring cursor-pointer rounded-sm underline decoration-border-primary underline-offset-4 transition-colors duration-100 hover:decoration-current", variants[variant], className)} />
}
