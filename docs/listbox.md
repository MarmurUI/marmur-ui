# ListBox

A list with a choice. Select and dropdown share its panel and row.

Behavior: [React Aria ListBox](https://react-aria.adobe.com/ListBox)

```tsx
<ListBox aria-label="Role" selectionMode="single" defaultSelectedKeys={["editor"]}>
  <ListBoxItem id="editor">Editor</ListBoxItem>
  <ListBoxItem id="reader">Reader</ListBoxItem>
  <ListBoxItem id="admin">Admin</ListBoxItem>
</ListBox>
```

## Installation

```bash
npx marmurui add listbox
```

### Usage

```tsx
import { ListBox, ListBoxItem } from "@/components/listbox"

<ListBox aria-label="Role" selectionMode="single">
  <ListBoxItem id="editor">Editor</ListBoxItem>
  <ListBoxItem id="reader">Reader</ListBoxItem>
</ListBox>
```

## Props

| Name | Type | Default | What it does |
| --- | --- | --- | --- |
| selectionMode | `"none" \| "single" \| "multiple"` | `"none"` | How many rows can be chosen. |
| selectedKeys | `Iterable<Key>` |  | Ids of the chosen rows, when you control them. |
| onSelectionChange | `(keys: "all" \| Set<Key>) => void` |  | Runs when the choice changes. |

## Keyboard

| Key | What it does |
| --- | --- |
| ↑, ↓ | Move through the list. |
| Home | Moves to the first row. |
| End | Moves to the last row. |
| A–Z | Jumps to the row that starts with these letters. |
| Enter, Space | Picks the row. |
