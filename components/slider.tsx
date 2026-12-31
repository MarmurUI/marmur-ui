"use client"

import type { ReactNode } from "react"
import { Label, Slider as AriaSlider, SliderFill, SliderOutput, SliderThumb, SliderTrack, type SliderProps as AriaSliderProps } from "react-aria-components"

export interface SliderProps<T extends number | number[]> extends Omit<AriaSliderProps<T>, "className" | "children"> {
  label?: ReactNode
  /** Hides the number next to the label. */
  hideValue?: boolean
  /** Names of the two handles of a range, for screen readers. */
  handleLabels?: [string, string]
}

/** One handle for a number, two for a range: give it an array of two numbers. */
export function Slider<T extends number | number[]>({ label, hideValue, handleLabels = ["From", "To"], ...props }: SliderProps<T>) {
  return (
    <AriaSlider {...props} className="group flex w-full flex-col gap-1.5">
      {(label || !hideValue) && (
        <div className="flex justify-between gap-3 text-sm">
          <Label className="font-semibold text-secondary group-data-[disabled]:text-quaternary">{label}</Label>
          {!hideValue && <SliderOutput className="text-tertiary tabular-nums group-data-[disabled]:text-quaternary">{({ state }) => state.values.map((_, i) => state.getThumbValueLabel(i)).join(" – ")}</SliderOutput>}
        </div>
      )}
      {/* The handle stops at the ends of the line, so the line is wider than the way of the handle by half a handle on each side */}
      <SliderTrack className="relative mx-2.5 h-(--size-control-xs) cursor-pointer data-[disabled]:cursor-not-allowed">
        {({ state }) => {
          const isRange = state.values.length > 1
          return (
            <>
              <span className="absolute -inset-x-2.5 top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-quaternary group-data-[disabled]:bg-tertiary" />
              {!isRange && <span className="absolute -left-2.5 top-1/2 h-1.5 w-2.5 -translate-y-1/2 rounded-l-full bg-brand-primary group-data-[disabled]:bg-quaternary" />}
              <SliderFill className="top-1/2! h-1.5! -translate-y-1/2 bg-brand-primary group-data-[disabled]:bg-quaternary" />
              {state.values.map((_, i) => (
                <SliderThumb key={i} index={i} aria-label={isRange ? handleLabels[i] : undefined}
                  className="top-1/2 size-(--size-control-xs) rounded-full border-2 border-brand_alt bg-fg-white shadow-sm outline-2 outline-offset-2 outline-transparent transition-shadow duration-150 data-[dragging]:shadow-[0_0_0_4px_var(--color-bg-brand-secondary)] data-[hovered]:shadow-[0_0_0_4px_var(--color-bg-brand-secondary)] data-[focus-visible]:outline-focus-ring data-[disabled]:border-secondary data-[disabled]:bg-tertiary data-[disabled]:shadow-none!" />
              ))}
            </>
          )
        }}
      </SliderTrack>
    </AriaSlider>
  )
}
