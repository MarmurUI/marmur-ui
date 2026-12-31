"use client"

import { useState, type ReactNode } from "react"
import { Group, SearchField as AriaSearchField, TextArea, TextField, type SearchFieldProps as AriaSearchFieldProps, type TextFieldProps } from "react-aria-components"
import { Button, type ControlSize } from "./button"
import { cx } from "./cx"
import { Field, fieldBox, fieldRoot, type FieldProps, type FieldVariant } from "./field"
import { CloseIcon, EyeIcon, EyeOffIcon, SearchIcon } from "./icons"
import { bareInput, InputGroup, type InputGroupProps } from "./input-group"

export interface InputProps extends Omit<TextFieldProps, "className" | "children">, FieldProps, InputGroupProps {}

export function Input({ label, hint, errorMessage, status, look, size, variant, placeholder, start, end, prefix, suffix, type, ...props }: InputProps) {
  const [shown, setShown] = useState(false)
  const password = type === "password"
  const eye = (
    <Button variant="quaternary" size="sm" iconOnly className="-mr-1" isDisabled={props.isDisabled} aria-label={shown ? "Hide password" : "Show password"} onPress={() => setShown(!shown)}>
      {shown ? <EyeOffIcon /> : <EyeIcon />}
    </Button>
  )
  return (
    <TextField {...(password && { spellCheck: "false", autoCapitalize: "none" })} {...props} type={password && shown ? "text" : type} data-status={status} data-look={look} className={fieldRoot}>
      <Field label={label} hint={hint} errorMessage={errorMessage}>
        <InputGroup size={size} variant={variant} placeholder={placeholder} start={start} end={password ? eye : end} prefix={prefix} suffix={suffix} />
      </Field>
    </TextField>
  )
}

export function Textarea({ label, hint, errorMessage, status, look, variant, placeholder, rows = 3, ...props }: Omit<InputProps, "size" | "type" | "start" | "end" | "prefix" | "suffix"> & { rows?: number }) {
  return (
    <TextField {...props} data-status={status} data-look={look} className={fieldRoot}>
      <Field label={label} hint={hint} errorMessage={errorMessage}>
        <Group className={cx(fieldBox(variant), "[--field-radius:var(--radius-lg)]")}>
          <TextArea rows={rows} placeholder={placeholder} className={cx(bareInput, "block resize-none px-3 py-2")} />
        </Group>
      </Field>
    </TextField>
  )
}

export interface SearchFieldProps extends Omit<AriaSearchFieldProps, "className" | "children">, FieldProps {
  size?: ControlSize
  variant?: FieldVariant
  placeholder?: string
  end?: ReactNode
}

export function SearchField({ label, hint, errorMessage, status, look, size = "lg", variant, placeholder = "Search", end, ...props }: SearchFieldProps) {
  return (
    <AriaSearchField {...props} data-status={status} data-look={look} className={fieldRoot}>
      {({ isEmpty }) => (
        <Field label={label} hint={hint} errorMessage={errorMessage}>
          <InputGroup
            size={size}
            variant={variant}
            placeholder={placeholder}
            start={<SearchIcon />}
            end={isEmpty ? end : <Button variant="quaternary" size="sm" iconOnly aria-label="Clear search" className="-mr-1"><CloseIcon /></Button>}
          />
        </Field>
      )}
    </AriaSearchField>
  )
}
