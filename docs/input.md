# Input

One line of text.

Behavior: [React Aria TextField](https://react-aria.adobe.com/TextField)

```tsx
<Input label="Email" placeholder="you@example.com" hint="We only use it to sign you in." />
```

## Installation

```bash
npx marmurui add input
```

### Usage

```tsx
import { Input } from "@/components/input"

<Input label="Email" />
```

## Examples

### Styles

Raised has a small shadow, flat has none.

```tsx
<Input look="raised" label="Raised" placeholder="you@example.com" />
<Input look="flat" label="Flat" placeholder="you@example.com" />
```

### Two backgrounds

Primary is white with a thin border. Secondary is filled, for a white page where the field has to stand out.

```tsx
<Input label="Primary" placeholder="you@example.com" />
<Input variant="secondary" label="Secondary" placeholder="you@example.com" />
```

### States

The primary background and the secondary one. Hover and Focus are held in place here, the rest are live.

```tsx
<Input label="Empty" placeholder="you@example.com" />
<Input label="Filled" defaultValue="dana@example.com" />
<Input label="Disabled" defaultValue="dana@example.com" isDisabled />
```

### Warning, success, error

The color goes to the border, the ring in focus and the text under the field. Always say in words what is going on.

```tsx
<Input label="Warning" defaultValue="dana@gmial.com" status="warning" hint="Did you mean gmail.com?" />
<Input label="Success" defaultValue="dana@example.com" status="success" hint="This address is confirmed." />
<Input label="Error" defaultValue="dana@" isInvalid errorMessage="Enter a full address." />
```

### Warning, success, error in focus

The ring takes the color of the state. The look is held in place here.

```tsx
<Input label="Warning" defaultValue="dana@gmial.com" status="warning" hint="Did you mean gmail.com?" />
```

### Sizes

```tsx
<Input size="lg" aria-label="Large" placeholder="Input lg (40)" />
<Input size="md" aria-label="Medium" placeholder="Input md (32)" />
<Input size="sm" aria-label="Small" placeholder="Input sm (24)" />
```

### Number

```tsx
<NumberField label="Seats" defaultValue={5} minValue={1} maxValue={20} />
```

### Password

The eye shows what you typed and hides it again.

```tsx
<Input type="password" label="Password" hint="At least 8 characters." />
```

### Prefix and suffix

```tsx
<Input label="Website" prefix="https://" placeholder="example.com" />
<Input label="Store address" suffix=".example.com" placeholder="my-store" />
```

### With a list

The prefix or the suffix can be a short list to choose from.

```tsx
<Input
  label="Phone"
  type="tel"
  prefix={
    <InputGroupSelect aria-label="Country code" defaultValue="+1">
      <SelectItem id="+1" detail="United States">+1</SelectItem>
      <SelectItem id="+44" detail="United Kingdom">+44</SelectItem>
      <SelectItem id="+380" detail="Ukraine">+380</SelectItem>
    </InputGroupSelect>
  }
/>
<Input
  label="Amount"
  inputMode="decimal"
  suffix={
    <InputGroupSelect aria-label="Currency" defaultValue="USD">
      <SelectItem id="USD" detail="US dollar">USD</SelectItem>
      <SelectItem id="EUR" detail="Euro">EUR</SelectItem>
      <SelectItem id="GBP" detail="Pound">GBP</SelectItem>
    </InputGroupSelect>
  }
/>
```

## Props

| Name | Type | Default | What it does |
| --- | --- | --- | --- |
| value | `string` |  | The text, when you control it. |
| onChange | `(value: string) => void` |  | Every keystroke. |
| type | `string` | `"text"` | As in HTML. With password you get the eye button. |
| variant | `"primary" \| "secondary"` | `"primary"` | White with a border, or filled. |
| size | `"lg" \| "md" \| "sm"` | `"lg"` | Height 40, 32 or 24. |
| start | `ReactNode` |  | Inside the field, before the text: an icon. |
| end | `ReactNode` |  | Inside the field, after the text. |
| prefix | `ReactNode` |  | Joined to the left edge: text or an InputGroupSelect. |
| suffix | `ReactNode` |  | Joined to the right edge: text or an InputGroupSelect. |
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
| Tab | Moves to the field and selects its text. |
