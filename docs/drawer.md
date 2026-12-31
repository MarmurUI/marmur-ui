# Drawer

A panel that slides in from the edge of the screen. On a phone the navigation of this site opens in it.

Behavior: [React Aria Modal](https://react-aria.adobe.com/Modal)

Escape or a click outside closes it.

```tsx
<DrawerTrigger>
  <Button variant="tertiary">Open Filters</Button>
  <Drawer aria-label="Filters" header="Filters">
    <div className="flex flex-col gap-4 px-7">
      <Checkbox defaultSelected>Paid</Checkbox>
      <Checkbox>Pending</Checkbox>
    </div>
  </Drawer>
</DrawerTrigger>
```

## Installation

```bash
npx marmurui add drawer
```

### Usage

```tsx
import { Button } from "@/components/button"
import { Drawer, DrawerTrigger } from "@/components/drawer"

<DrawerTrigger>
  <Button>Filters</Button>
  <Drawer aria-label="Filters" header="Filters">
    <p>Your filters</p>
  </Drawer>
</DrawerTrigger>
```

## Props

| Name | Type | Default | What it does |
| --- | --- | --- | --- |
| side | `"left" \| "right"` | `"right"` | Edge of the screen it is attached to. |
| header | `ReactNode` |  | Top line, next to the close button. |
| aria-label | `string` |  | Name of the panel for screen readers. |
| isOpen | `boolean` |  | Open or closed, when your code decides. No trigger is needed then. |
| onOpenChange | `(isOpen: boolean) => void` |  | Called when the panel opens or closes itself. |

## Keyboard

| Key | What it does |
| --- | --- |
| Tab | Moves through the controls inside and does not leave the window. |
| Shift, Tab | Moves back. |
| Escape | Closes the window and returns to the button that opened it. |
