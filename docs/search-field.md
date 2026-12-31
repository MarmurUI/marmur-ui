# Search field

An input for searching. Escape or the cross clears it.

Behavior: [React Aria SearchField](https://react-aria.adobe.com/SearchField)

```tsx
<SearchField aria-label="Search icons" placeholder="Search icons" />
```

## Installation

```bash
npx marmurui add search-field
```

### Usage

```tsx
import { SearchField } from "@/components/input"

<SearchField aria-label="Search projects" />
```

## Props

| Name | Type | Default | What it does |
| --- | --- | --- | --- |
| value | `string` |  | The text, when you control it. |
| size | `"lg" \| "md" \| "sm"` | `"lg"` | Height 40, 32 or 24. |
| onChange | `(value: string) => void` |  | Every keystroke. |
| onSubmit | `(value: string) => void` |  | Enter. |

## Keyboard

| Key | What it does |
| --- | --- |
| Enter | Starts the search. |
| Escape | Clears the field. |
