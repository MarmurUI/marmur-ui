# Input group

An input with something added on either side: an icon, text, a button or a list.

Behavior: [React Aria Group](https://react-aria.adobe.com/Group)

Start and end sit next to the text, with no line between them.

```tsx
<Input label="Email" placeholder="you@example.com" start={<LetterIcon />} />
<Input label="Weight" defaultValue="12" end={<span>kg</span>} />
```

## Installation

```bash
npx marmurui add input-group
```

### Usage

```tsx
import { Input } from "@/components/input"

<Input label="Website" prefix="https://" />
```

## Examples

### Prefix and suffix

Joined to the edge of the field, behind a thin line.

```tsx
<Input label="Website" prefix="https://" placeholder="example.com" />
<Input label="Store address" suffix=".example.com" placeholder="my-store" />
```

### List on the left

The field shows the code, the list also shows the country.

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
```

### List on the right

```tsx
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

### Sizes and backgrounds

```tsx
<Input size="lg" aria-label="Website" prefix="https://" placeholder="example.com" />
<Input size="md" aria-label="Website" prefix="https://" placeholder="example.com" />
<Input size="sm" aria-label="Website" prefix="https://" placeholder="example.com" />
<Input variant="secondary" aria-label="Website" prefix="https://" placeholder="example.com" />
<Input isDisabled aria-label="Website" prefix="https://" placeholder="example.com" />
```

## Props

| Name | Type | Default | What it does |
| --- | --- | --- | --- |
| start | `ReactNode` |  | Inside the field, before the text: an icon. |
| end | `ReactNode` |  | Inside the field, after the text. |
| prefix | `ReactNode` |  | Joined to the left edge: text or an InputGroupSelect. |
| suffix | `ReactNode` |  | Joined to the right edge: text or an InputGroupSelect. |

## Keyboard

| Key | What it does |
| --- | --- |
| Tab | Moves from the field to the button or the list next to it. |
