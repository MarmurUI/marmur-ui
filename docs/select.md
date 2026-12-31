# Select

One choice from a list that opens on click.

Behavior: [React Aria Select](https://react-aria.adobe.com/Select)

```tsx
<Select label="Role for new members" defaultValue="editor">
  <SelectItem id="editor">Editor</SelectItem>
  <SelectItem id="reader">Reader</SelectItem>
  <SelectItem id="admin">Admin</SelectItem>
</Select>
```

## Installation

```bash
npx marmurui add select
```

### Usage

```tsx
import { Select, SelectItem } from "@/components/select"

<Select label="Role">
  <SelectItem id="editor">Editor</SelectItem>
  <SelectItem id="reader">Reader</SelectItem>
</Select>
```

## Props

| Name | Type | Default | What it does |
| --- | --- | --- | --- |
| value | `Key \| null` |  | Id of the chosen item, when you control it. |
| onChange | `(value: Key \| null) => void` |  | Runs when another item is chosen. |
| placeholder | `string` | `"Select an item"` | Shown while nothing is chosen. |
| detail | `string` |  | On SelectItem: quiet text after the name, such as a country next to its code. |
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
| Enter, Space, ↓ | Opens the list. |
| ↑, ↓ | Move through the open list. |
| A–Z | Jumps to the option that starts with these letters. |
| Enter, Space | Picks the option and closes the list. |
| Escape | Closes the list without a change. |
