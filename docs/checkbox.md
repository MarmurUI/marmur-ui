# Checkbox

Turns one option on or off, or picks several from a list.

Behavior: [React Aria Checkbox](https://react-aria.adobe.com/Checkbox)

```tsx
<Checkbox defaultSelected hint="Readers can leave them.">
  Allow comments
</Checkbox>
```

## Installation

```bash
npx marmurui add checkbox
```

### Usage

```tsx
import { Checkbox } from "@/components/checkbox"

<Checkbox>Allow comments</Checkbox>
```

## Examples

### States

```tsx
<Checkbox>Off</Checkbox>
<Checkbox defaultSelected>On</Checkbox>
<Checkbox isIndeterminate>Some selected</Checkbox>
<Checkbox isDisabled defaultSelected>Disabled</Checkbox>
```

## Props

| Name | Type | Default | What it does |
| --- | --- | --- | --- |
| hint | `ReactNode` |  | Line under the name. |
| isSelected | `boolean` |  | Controlled state. |
| onChange | `(isSelected: boolean) => void` |  | Runs on every change. |
| isIndeterminate | `boolean` | `false` | Some of the nested options are on. |
| isDisabled | `boolean` | `false` | Turns the checkbox off. |

## Keyboard

| Key | What it does |
| --- | --- |
| Space | Turns the option on or off. |
| Tab | Moves to the next control. |
