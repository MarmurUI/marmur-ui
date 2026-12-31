# Pagination

Moves through a long list page by page.

On a narrow screen the numbers give way to a short line.

```tsx
<Pagination total={12} defaultPage={5} onChange={(page) => load(page)} />
```

## Installation

```bash
npx marmurui add pagination
```

### Usage

```tsx
import { Pagination } from "@/components/pagination"

<Pagination total={10} onChange={(page) => console.log(page)} />
```

## Examples

### Compact

Under a small table or inside a panel.

```tsx
<Pagination total={12} defaultPage={2} compact />
```

### Sizes

```tsx
<Pagination total={5} size="lg" />
<Pagination total={5} size="md" />
<Pagination total={5} size="sm" />
```

## Props

| Name | Type | Default | What it does |
| --- | --- | --- | --- |
| total | `number` |  | How many pages there are. |
| page | `number` |  | The current page, when you control it. The first one is 1. |
| defaultPage | `number` | `1` | The page to start from. |
| onChange | `(page: number) => void` |  | Runs when another page is chosen. |
| compact | `boolean` | `false` | Shows “Page 2 of 12” in place of the numbers. |
| size | `"lg" \| "md" \| "sm"` | `"md"` | Height 40, 32 or 24. |
| isDisabled | `boolean` | `false` | Turns the buttons off, while a page loads. |

## Keyboard

| Key | What it does |
| --- | --- |
| Tab | Moves to the next button. |
| Enter, Space | Opens the page. |
