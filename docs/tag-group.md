# Tag group

Short labels you can pick, remove or follow.

Behavior: [React Aria TagGroup](https://react-aria.adobe.com/TagGroup)

```tsx
<TagGroup aria-label="Topics" selectionMode="multiple" defaultSelectedKeys={["design"]}>
  <Tag id="design">Design</Tag>
  <Tag id="code">Code</Tag>
  <Tag id="icons">Icons</Tag>
</TagGroup>
```

## Installation

```bash
npx marmurui add tag-group
```

### Usage

```tsx
import { Tag, TagGroup } from "@/components/tag-group"

<TagGroup aria-label="Topics" selectionMode="multiple">
  <Tag id="design">Design</Tag>
  <Tag id="code">Code</Tag>
</TagGroup>
```

## Examples

### Remove

```tsx
<TagGroup aria-label="Filters" onRemove={(keys) => remove(keys)}>
  <Tag id="paid">Paid</Tag>
</TagGroup>
```

### Links

Used at the top of these pages. An arrow marks a page on another site.

```tsx
<TagLink href="https://react-aria.adobe.com/TagGroup">React Aria</TagLink>
<TagLink href="#badge">Badge</TagLink>
```

### Sizes

```tsx
<TagGroup size="md" aria-label="Topics">
  <Tag id="design">Design</Tag>
  <Tag id="code">Code</Tag>
</TagGroup>
<TagGroup size="sm" aria-label="Topics">
  <Tag id="design">Design</Tag>
  <Tag id="code">Code</Tag>
</TagGroup>
```

## Props

| Name | Type | Default | What it does |
| --- | --- | --- | --- |
| size | `"md" \| "sm"` | `"sm"` | Height 32 or 24. |
| selectionMode | `"none" \| "single" \| "multiple"` | `"none"` | How many tags can be picked. |
| selectedKeys | `Iterable<Key>` |  | Ids of the chosen tags, when you control them. |
| onSelectionChange | `(keys: "all" \| Set<Key>) => void` |  | Runs when the choice changes. |
| onRemove | `(keys: Set<Key>) => void` |  | Adds a cross to every tag. |
| label | `ReactNode` |  | Name of the set, above it. |

## Keyboard

| Key | What it does |
| --- | --- |
| Tab | Moves into the group and out of it. |
| ←, → | Move between the tags. |
| Enter, Space | Picks the tag. |
| Delete, Backspace | Removes the tag, if it can be removed. |
