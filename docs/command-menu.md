# Command menu

A window that finds any page or action by name, from the keyboard. The search on this site is built on it.

Behavior: [React Aria Autocomplete](https://react-aria.adobe.com/Autocomplete)

Type “add” or “billing”: keywords find an item by words that are not in its name.

```tsx
const [isOpen, setOpen] = useState(false)

<Button variant="tertiary" onPress={() => setOpen(true)}>Open Menu</Button>
<CommandMenu aria-label="Search the project" isOpen={isOpen} onOpenChange={setOpen}>
  <CommandMenuSection title="Actions">
    <CommandMenuItem onAction={createProject} keywords="add" end="N">New project</CommandMenuItem>
    <CommandMenuItem onAction={invite} keywords="add member">Invite people</CommandMenuItem>
  </CommandMenuSection>
  <CommandMenuSection title="Go to">
    <CommandMenuItem href="/invoices" keywords="billing">Invoices</CommandMenuItem>
    <CommandMenuItem href="/settings">Settings</CommandMenuItem>
  </CommandMenuSection>
</CommandMenu>
```

## Installation

```bash
npx marmurui add command-menu
```

### Usage

```tsx
import { CommandMenu, CommandMenuItem, CommandMenuSection } from "@/components/command-menu"

<CommandMenu aria-label="Search the project" isOpen>
  <CommandMenuSection title="Go to">
    <CommandMenuItem href="/invoices">Invoices</CommandMenuItem>
    <CommandMenuItem href="/settings">Settings</CommandMenuItem>
  </CommandMenuSection>
</CommandMenu>
```

## Props

| Name | Type | Default | What it does |
| --- | --- | --- | --- |
| isOpen | `boolean` |  | Whether the window is open. |
| onOpenChange | `(isOpen: boolean) => void` |  | Escape, a click outside, the button. |
| placeholder | `string` | `"Search"` | Text in the empty field. |
| empty | `ReactNode` | `"Nothing found."` | Shown when nothing matches. |
| query | `string` |  | The typed text, when you need to control it. |
| onQueryChange | `(query: string) => void` |  | Every keystroke. |
| keywords | `string` |  | On an item: other words that find it. |
| end | `ReactNode` |  | On an item: a note or a shortcut on the right. |

## Keyboard

| Key | What it does |
| --- | --- |
| ↑, ↓ | Move through the results while you type. |
| Enter | Opens the page or runs the action. |
| Escape | Closes the window. |
