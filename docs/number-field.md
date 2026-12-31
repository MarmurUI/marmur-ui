# Number field

Takes digits only. Buttons and arrow keys step the value up and down.

Behavior: [React Aria NumberField](https://react-aria.adobe.com/NumberField)

The buttons stop at the smallest and the largest value.

```tsx
<NumberField label="Seats" defaultValue={5} minValue={1} maxValue={20} hint="From 1 to 20." />
```

## Installation

```bash
npx marmurui add number-field
```

### Usage

```tsx
import { NumberField } from "@/components/number-field"

<NumberField label="Seats" defaultValue={5} minValue={1} />
```

## Examples

### Money and percent

Formatting follows the language of the reader.

```tsx
<NumberField label="Price" defaultValue={49} formatOptions={{ style: "currency", currency: "USD" }} />
<NumberField label="Discount" defaultValue={0.15} step={0.05} formatOptions={{ style: "percent" }} />
```

### Sizes and backgrounds

```tsx
<NumberField size="lg" label="Seats" defaultValue={5} />
<NumberField size="md" label="Seats" defaultValue={5} />
<NumberField size="sm" label="Seats" defaultValue={5} />
<NumberField variant="secondary" label="Seats" defaultValue={5} />
<NumberField isDisabled label="Seats" defaultValue={5} />
```

## Props

| Name | Type | Default | What it does |
| --- | --- | --- | --- |
| value | `number` |  | The number, when you control it. |
| onChange | `(value: number) => void` |  | Runs when people leave the field or press a button. |
| minValue | `number` |  | The smallest value. |
| maxValue | `number` |  | The largest value. |
| step | `number` | `1` | How much one press changes. |
| formatOptions | `Intl.NumberFormatOptions` |  | Currency, percent, units. |
| variant | `"primary" \| "secondary"` | `"primary"` | White with a border, or filled. |
| size | `"lg" \| "md" \| "sm"` | `"lg"` | Height 40, 32 or 24. |
| label | `ReactNode` |  | Name of the field, above it. |
| hint | `ReactNode` |  | Help text under the field. The error replaces it. |
| errorMessage | `ReactNode` |  | Text shown while the field is invalid. |
| isInvalid | `boolean` | `false` | Marks the value as wrong. |
| status | `"warning" \| "success"` |  | Yellow or green border and hint. An error wins over it. |
| look | `"raised" \| "flat"` | `"raised"` | With a small shadow or without it. |
| isDisabled | `boolean` | `false` | Turns the field off. |

## Keyboard

| Key | What it does |
| --- | --- |
| ↑, ↓ | One step up or down. |
| Home | The smallest value, if there is one. |
| End | The largest value, if there is one. |
