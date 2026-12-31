# Dropdown

A list of actions behind a button.

Behavior: [React Aria Menu](https://react-aria.adobe.com/Menu)

Opens with a click, Enter or the down arrow. Type a letter to jump to an item.

```tsx
<Dropdown>
  <Button variant="tertiary" iconOnly aria-label="Project actions"><DotsHorizontalIcon /></Button>
  <DropdownMenu>
    <DropdownItem><PencilIcon />Rename</DropdownItem>
    <DropdownItem><UserIcon />Share</DropdownItem>
    <DropdownSeparator />
    <DropdownItem destructive><TrashIcon />Delete</DropdownItem>
  </DropdownMenu>
</Dropdown>
```

## Installation

```bash
npx marmurui add dropdown
```

### Usage

```tsx
import { Button } from "@/components/button"
import { Dropdown, DropdownItem, DropdownMenu } from "@/components/dropdown"

<Dropdown>
  <Button>Actions</Button>
  <DropdownMenu>
    <DropdownItem>Rename</DropdownItem>
    <DropdownItem destructive>Delete</DropdownItem>
  </DropdownMenu>
</Dropdown>
```

## Props

| Name | Type | Default | What it does |
| --- | --- | --- | --- |
| placement | `Placement` | `"bottom start"` | On DropdownMenu: the side of the button it opens on. |
| destructive | `boolean` | `false` | On DropdownItem: red look for actions that remove something. |

## Keyboard

| Key | What it does |
| --- | --- |
| Enter, Space, ↓ | Opens the menu. |
| ↑, ↓ | Move through the menu. |
| A–Z | Jumps to the action that starts with these letters. |
| Enter, Space | Runs the action. |
| Escape | Closes the menu. |
