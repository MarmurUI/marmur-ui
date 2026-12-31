"use client"

import { AppleLogo, FacebookLogo, FigmaLogo, GitHubLogo, GoogleLogo, XLogo } from "./brand-icons"
import { Button, type ButtonProps } from "./button"

const brands = {
  google: { name: "Google", Logo: GoogleLogo },
  apple: { name: "Apple", Logo: AppleLogo },
  github: { name: "GitHub", Logo: GitHubLogo },
  figma: { name: "Figma", Logo: FigmaLogo },
  facebook: { name: "Facebook", Logo: FacebookLogo },
  x: { name: "X", Logo: XLogo },
}
export type SocialBrand = keyof typeof brands

export interface SocialButtonProps extends Omit<ButtonProps, "variant" | "destructive" | "children" | "icon"> {
  brand: SocialBrand
  /** "Continue with Google" by default */
  children?: string
}

/** Signs in with an account from another service. */
export function SocialButton({ brand, children, iconOnly, ...props }: SocialButtonProps) {
  const { name, Logo } = brands[brand]
  const text = children ?? `Continue with ${name}`
  return iconOnly
    ? <Button {...props} variant="tertiary" iconOnly aria-label={text}><Logo className="text-fg-primary!" /></Button>
    : <Button {...props} variant="tertiary"><Logo className="text-fg-primary!" />{text}</Button>
}
