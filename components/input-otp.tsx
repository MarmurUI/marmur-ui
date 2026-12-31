"use client"

import { Fragment, useState } from "react"
import { Input, TextField, type TextFieldProps } from "react-aria-components"
import { cx } from "./cx"
import { Field, fieldBox, fieldRoot, fieldSizes, type FieldProps, type FieldVariant } from "./field"

export interface InputOTPProps extends Omit<TextFieldProps, "className" | "children" | "maxLength" | "type">, FieldProps {
  /** Digits in each group: [6] is one row of six, [3, 3] has a dash in the middle. */
  groups?: number[]
  size?: "lg" | "md"
  variant?: FieldVariant
  /** Runs when the last digit is in. */
  onComplete?: (code: string) => void
}

/** A one-time code. One real text field lies over the boxes, so paste and codes from messages work. */
export function InputOTP({ label, hint, errorMessage, status, look, groups = [6], size = "lg", variant, onComplete, value, defaultValue = "", onChange, ...props }: InputOTPProps) {
  const [own, setOwn] = useState(defaultValue)
  const [isFocused, setFocused] = useState(false)
  const code = value ?? own
  const length = groups.reduce((sum, n) => sum + n, 0)
  const change = (text: string) => {
    const next = text.replace(/\D/g, "").slice(0, length)
    setOwn(next)
    if (next === code) return
    onChange?.(next)
    if (next.length === length) onComplete?.(next)
  }
  return (
    <TextField {...props} value={code} onChange={change} data-status={status} data-look={look} className={fieldRoot}>
      {({ isInvalid, isDisabled }) => (
        <Field label={label} hint={hint} errorMessage={errorMessage}>
          <div data-invalid={isInvalid || undefined} data-disabled={isDisabled || undefined} data-status={status} data-look={look} className="relative flex w-fit max-w-full items-center gap-2">
            {groups.map((count, g) => {
              const before = groups.slice(0, g).reduce((sum, n) => sum + n, 0)
              return (
                <Fragment key={g}>
                  {g > 0 && <span aria-hidden="true" className="h-px w-2 shrink-0 bg-fg-quaternary" />}
                  {Array.from({ length: count }, (_, n) => before + n).map((i) => {
                    // The next empty box is the active one. With the whole code in, it is the last box
                    const isActive = isFocused && i === Math.min(code.length, length - 1)
                    return (
                      <span key={i} aria-hidden="true" data-focus-within={isActive || undefined} className={cx(fieldBox(variant), fieldSizes[size], "flex min-w-0 shrink items-center justify-center font-semibold tabular-nums", size === "lg" ? "w-(--size-control-lg) text-md!" : "w-(--size-control-md)")}>
                        {code[i] ?? (isActive && <span className="h-4 w-px animate-caret bg-fg-brand-primary" />)}
                      </span>
                    )
                  })}
                </Fragment>
              )
            })}
            <Input inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]*"
              onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
              // Digits go in and out at the end only, like in the boxes
              onSelect={(e) => { const end = e.currentTarget.value.length; if (e.currentTarget.selectionStart !== end && e.currentTarget.selectionStart === e.currentTarget.selectionEnd) e.currentTarget.setSelectionRange(end, end) }}
              className="absolute inset-0 w-full cursor-text opacity-0 disabled:cursor-not-allowed" />
          </div>
        </Field>
      )}
    </TextField>
  )
}
