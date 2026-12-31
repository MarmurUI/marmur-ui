# Button group

Joins buttons that act on the same thing into one shape.

Behavior: [React Aria Group](https://react-aria.adobe.com/Group)

The group sets the variant and the size of every button inside.

```tsx
<ButtonGroup aria-label="Document actions">
  <Button>Edit</Button>
  <Button>Copy</Button>
  <Button iconOnly aria-label="More"><DotsHorizontalIcon /></Button>
</ButtonGroup>
```

## Installation

```bash
npx marmurui add button-group
```

### Usage

```tsx
import { Button } from "@/components/button"
import { ButtonGroup } from "@/components/button-group"

<ButtonGroup aria-label="History">
  <Button>Undo</Button>
  <Button>Redo</Button>
</ButtonGroup>
```

## Examples

### Split button

The left part does the usual thing, the right part opens the other ways to do it. A ButtonGroup with a Dropdown inside.

```tsx
<ButtonGroup variant="primary" aria-label="Publish">
  <Button>Publish</Button>
  <Dropdown>
    <Button iconOnly aria-label="More ways to publish"><ChevronDownIcon /></Button>
    <DropdownMenu placement="bottom end">
      <DropdownItem>Schedule</DropdownItem>
      <DropdownItem>Publish as draft</DropdownItem>
    </DropdownMenu>
  </Dropdown>
</ButtonGroup>
```

### Sizes

```tsx
<ButtonGroup size="lg" aria-label="Actions">
  <Button>Edit</Button>
  <Button>Copy</Button>
</ButtonGroup>
<ButtonGroup size="md" aria-label="Actions">
  <Button>Edit</Button>
  <Button>Copy</Button>
</ButtonGroup>
<ButtonGroup size="sm" aria-label="Actions">
  <Button>Edit</Button>
  <Button>Copy</Button>
</ButtonGroup>
<ButtonGroup size="xs" aria-label="Actions">
  <Button>Edit</Button>
  <Button>Copy</Button>
</ButtonGroup>
<ButtonGroup size="2xs" aria-label="Actions">
  <Button>Edit</Button>
  <Button>Copy</Button>
</ButtonGroup>
```

## Props

| Name | Type | Default | What it does |
| --- | --- | --- | --- |
| variant | `"primary" \| "secondary" \| "tertiary" \| "quaternary"` | `"tertiary"` | Look of every button inside. |
| size | `"lg" \| "md" \| "sm" \| "xs" \| "2xs"` | `"lg"` | Height 40, 32, 24, 20 or 16. |
| look | `"raised" \| "flat" \| "gradient"` | `"gradient"` | Look of every button inside. |
| fullWidth | `boolean` | `false` | As wide as the place it is in, with equal parts. |
| aria-label | `string` |  | What the buttons act on, for screen readers. |

## Keyboard

| Key | What it does |
| --- | --- |
| Tab | Moves to the next button of the group. |
| Enter, Space | Presses the button. |
