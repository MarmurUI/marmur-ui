# Slider

Picks a number or a range by dragging, when an exact value is not needed.

Behavior: [React Aria Slider](https://react-aria.adobe.com/Slider)

```tsx
<Slider label="Volume" defaultValue={60} />
```

## Installation

```bash
npx marmurui add slider
```

### Usage

```tsx
import { Slider } from "@/components/slider"

<Slider label="Volume" defaultValue={60} />
```

## Examples

### Range

An array of two numbers gives two handles.

```tsx
<Slider
  label="Price"
  defaultValue={[200, 640]}
  minValue={0}
  maxValue={1000}
  step={20}
  formatOptions={{ style: "currency", currency: "USD", maximumFractionDigits: 0 }}
/>
```

### Steps

```tsx
<Slider label="Seats" defaultValue={10} minValue={5} maxValue={50} step={5} />
```

### Without the number

```tsx
<Slider aria-label="Zoom" defaultValue={40} hideValue />
```

### Disabled

```tsx
<Slider label="Volume" defaultValue={60} isDisabled />
```

## Props

| Name | Type | Default | What it does |
| --- | --- | --- | --- |
| label | `ReactNode` |  | Name of the value, above the line. |
| value | `number \| number[]` |  | One number, or two for a range, when you control it. |
| onChange | `(value: number \| number[]) => void` |  | Runs while a handle moves. |
| minValue | `number` | `0` | The left end. |
| maxValue | `number` | `100` | The right end. |
| step | `number` | `1` | The smallest change. |
| formatOptions | `Intl.NumberFormatOptions` |  | How to write the number: money, percent, units. |
| hideValue | `boolean` | `false` | Hides the number next to the label. |
| handleLabels | `[string, string]` | `["From", "To"]` | Names of the two handles for screen readers. |
| isDisabled | `boolean` | `false` | Turns the slider off. |

## Keyboard

| Key | What it does |
| --- | --- |
| ←, → | One step down or up. |
| PageUp, PageDown | A bigger step. |
| Home | The smallest value. |
| End | The largest value. |
| Tab | Moves to the next handle or control. |
