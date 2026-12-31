# Textarea

Several lines of text.

Behavior: [React Aria TextField](https://react-aria.adobe.com/TextField)

```tsx
<Textarea label="Description" placeholder="What is it about?" />
```

## Installation

```bash
npx marmurui add textarea
```

### Usage

```tsx
import { Textarea } from "@/components/input"

<Textarea label="Description" />
```

## Props

| Name | Type | Default | What it does |
| --- | --- | --- | --- |
| value | `string` |  | The text, when you control it. |
| onChange | `(value: string) => void` |  | Every keystroke. |
| rows | `number` | `3` | Visible lines. |
| variant | `"primary" \| "secondary"` | `"primary"` | White with a border, or filled. |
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
| Enter | Starts a new line. |
| Tab | Moves to the next control. |
