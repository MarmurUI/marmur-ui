# Combobox

A select you can type into, for lists too long to scroll through.

Behavior: [React Aria ComboBox](https://react-aria.adobe.com/ComboBox)

```tsx
<Combobox label="Country" placeholder="Start typing">
  <ComboboxItem id="ca">Canada</ComboboxItem>
  <ComboboxItem id="fr">France</ComboboxItem>
  <ComboboxItem id="pl">Poland</ComboboxItem>
  <ComboboxItem id="ua">Ukraine</ComboboxItem>
</Combobox>
```

## Installation

```bash
npx marmurui add combobox
```

### Usage

```tsx
import { Combobox, ComboboxItem } from "@/components/combobox"

<Combobox label="Country">
  <ComboboxItem id="ua">Ukraine</ComboboxItem>
  <ComboboxItem id="pl">Poland</ComboboxItem>
</Combobox>
```

## Examples

### With an icon

```tsx
<Combobox label="Assignee" placeholder="Name" start={<UserIcon />}>
  <ComboboxItem id="anna" detail="Design">Anna Kovalenko</ComboboxItem>
  <ComboboxItem id="tom" detail="Sales">Tom Reed</ComboboxItem>
</Combobox>
```

### Your own value

People can leave a value that is not in the list.

```tsx
<Combobox label="Job title" allowsCustomValue hint="Choose one or type your own">
  <ComboboxItem id="designer">Designer</ComboboxItem>
  <ComboboxItem id="developer">Developer</ComboboxItem>
</Combobox>
```

### Sizes

```tsx
<Combobox aria-label="Country" size="lg" placeholder="Large (40)">
  <ComboboxItem id="fr">France</ComboboxItem>
  <ComboboxItem id="ua">Ukraine</ComboboxItem>
</Combobox>
<Combobox aria-label="Country" size="md" placeholder="Medium (32)">
  <ComboboxItem id="fr">France</ComboboxItem>
  <ComboboxItem id="ua">Ukraine</ComboboxItem>
</Combobox>
<Combobox aria-label="Country" size="sm" placeholder="Small (24)">
  <ComboboxItem id="fr">France</ComboboxItem>
  <ComboboxItem id="ua">Ukraine</ComboboxItem>
</Combobox>
```

### Filled

Stands out from a white background without a border.

```tsx
<Combobox label="Country" variant="secondary" placeholder="Start typing">
  <ComboboxItem id="fr">France</ComboboxItem>
  <ComboboxItem id="ua">Ukraine</ComboboxItem>
</Combobox>
```

### Error and disabled

```tsx
<Combobox label="Country" isInvalid errorMessage="Choose a country from the list">
  <ComboboxItem id="fr">France</ComboboxItem>
  <ComboboxItem id="ua">Ukraine</ComboboxItem>
</Combobox>
<Combobox label="Country" isDisabled defaultInputValue="Ukraine">
  <ComboboxItem id="fr">France</ComboboxItem>
  <ComboboxItem id="ua">Ukraine</ComboboxItem>
</Combobox>
```

## Props

| Name | Type | Default | What it does |
| --- | --- | --- | --- |
| value | `Key \| null` |  | Id of the chosen item, when you control it. |
| onChange | `(value: Key \| null) => void` |  | Runs when another item is chosen. |
| detail | `string` |  | On ComboboxItem: quiet text after the name. |
| placeholder | `string` |  | Shown while the field is empty. |
| start | `ReactNode` |  | Icon before the text. |
| emptyText | `ReactNode` | `"Nothing found"` | Shown when nothing matches. |
| allowsCustomValue | `boolean` | `false` | Keeps a text that is not in the list. |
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
| A–Z | Opens the list and leaves only what matches. |
| ↑, ↓ | Open the list and move through it. |
| Enter | Picks the option and closes the list. |
| Escape | Closes the list. The second press clears the field. |
