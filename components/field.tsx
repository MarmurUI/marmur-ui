"use client"

import type { ReactNode } from "react"
import { FieldError, Label, Text } from "react-aria-components"

export interface FieldProps {
  label?: ReactNode
  hint?: ReactNode
  errorMessage?: ReactNode
  /** Colors the border and the hint. An error wins over it. */
  status?: "warning" | "success"
  /** Raised has a small shadow. */
  look?: "raised" | "flat"
}

/** Label, control, hint and error. Lives inside any React Aria field, which links the parts for screen readers. */
export function Field({ label, hint, errorMessage, children }: Omit<FieldProps, "status" | "look"> & { children: ReactNode }) {
  return (
    <>
      {label && <Label className="text-sm font-semibold text-secondary">{label}</Label>}
      {children}
      {hint && <Text slot="description" className="text-sm text-tertiary group-data-[invalid]/field:hidden group-data-[status=success]/field:text-success-primary group-data-[status=warning]/field:text-warning-primary">{hint}</Text>}
      <FieldError className="text-sm text-error-primary">{errorMessage}</FieldError>
    </>
  )
}

export const fieldRoot = "group/field flex w-full flex-col gap-1.5"

export type FieldVariant = "primary" | "secondary"

/* The box around the text: the same for input, search, select and textarea.
   A field size sets the height, the radius and the side padding.
   On hover the border gets one step stronger and the fill barely changes. In focus the border has the brand color, with a solid pale ring right around it.
   The shadow is the look, see data-fields in styles.css.
   The placeholder keeps its color in every state. Disabled text has the same color. */
const box =
  "fields-raised:shadow-xs dark:fields-raised:shadow-[inset_0_1px_0_var(--color-bg-tertiary)] " +
  "rounded-(--field-radius) border text-sm text-primary outline-none transition duration-200 ease-out pointer-coarse:text-md " +
  "[&>svg]:shrink-0 [&>svg]:text-fg-tertiary [&>svg]:transition-colors [&>svg]:duration-200 field-hover:[&>svg]:text-fg-secondary field-focus:[&>svg]:text-fg-secondary has-[input:not(:placeholder-shown)]:[&>svg]:text-fg-secondary " +
  "field-focus:border-brand field-focus:shadow-[0_0_0_4px_var(--color-bg-brand-secondary)] dark:field-focus:shadow-[0_0_0_4px_var(--color-bg-brand-tertiary)] " +
  "field-invalid:border-error! field-invalid:field-focus:shadow-[0_0_0_4px_var(--color-bg-error-secondary)] dark:field-invalid:field-focus:shadow-[0_0_0_4px_var(--color-bg-error-tertiary)] " +
  "field-warning:border-warning_subtle! dark:field-warning:border-warning! field-warning:field-focus:shadow-[0_0_0_4px_var(--color-bg-warning-secondary)] dark:field-warning:field-focus:shadow-[0_0_0_4px_var(--color-bg-warning-tertiary)] field-success:border-success! field-success:field-focus:shadow-[0_0_0_4px_var(--color-bg-success-secondary)] dark:field-success:field-focus:shadow-[0_0_0_4px_var(--color-bg-success-tertiary)] " +
  "field-disabled:pointer-events-none field-disabled:border-transparent! field-disabled:[&_.field-part]:border-secondary field-disabled:bg-tertiary field-disabled:text-quaternary field-disabled:[&>:not(svg)]:text-quaternary field-disabled:shadow-none! field-disabled:[&>svg]:text-current!"

const looks = {
  /* White, for a page or a card with a border around it */
  primary: "[&_.field-part]:border-secondary field-hover:[&_.field-part]:border-primary [&_.field-part-button[data-hovered]]:bg-tertiary [&_.field-part-button[data-focus-visible]]:bg-tertiary border-secondary bg-primary field-hover:border-primary field-hover:bg-secondary",
  /* Filled, when the field has to stand out from a white background */
  secondary: "[&_.field-part]:border-secondary [&_.field-part-button[data-hovered]]:bg-quaternary [&_.field-part-button[data-focus-visible]]:bg-quaternary border-transparent bg-tertiary field-hover:border-primary",
}

export const fieldBox = (variant: FieldVariant = "primary") => `${box} ${looks[variant]}`

export const fieldSizes = {
  lg: "h-(--size-control-lg) gap-2 [--field-radius:var(--radius-control-lg)] [--field-x:0.75rem]",
  md: "h-(--size-control-md) gap-1.5 [--field-radius:var(--radius-control-md)] [--field-x:0.625rem]",
  sm: "h-(--size-control-sm) gap-1 text-xs! [--field-radius:var(--radius-control-sm)] [--field-x:0.5rem]",
}

/* A part joined to the field: it fills the height, a thin line separates it from the text */
export const fieldPart = "field-part flex shrink-0 items-center self-stretch text-tertiary transition-colors duration-200 first:rounded-l-[calc(var(--field-radius)-1px)] first:border-r last:rounded-r-[calc(var(--field-radius)-1px)] last:border-l"
/* The same part as a button */
export const fieldPartButton = "field-part-button cursor-pointer outline-none data-[hovered]:text-secondary data-[focus-visible]:text-secondary data-[disabled]:cursor-not-allowed data-[disabled]:text-quaternary [&>svg]:shrink-0 [&>svg]:text-fg-tertiary data-[hovered]:[&>svg]:text-fg-secondary data-[disabled]:[&>svg]:text-current"
