# Popover

A small panel next to the control that opened it. Select and dropdown open in it.

Behavior: [React Aria Popover](https://react-aria.adobe.com/Popover)

```tsx
<PopoverTrigger>
  <Button variant="tertiary">Share</Button>
  <Popover className="w-72">
    <Dialog aria-label="Share">Anyone with the link can read this project.</Dialog>
  </Popover>
</PopoverTrigger>
```

## Installation

```bash
npx marmurui add popover
```

### Usage

```tsx
import { Button } from "@/components/button"
import { Popover, PopoverTrigger } from "@/components/popover"
import { Dialog } from "react-aria-components"

<PopoverTrigger>
  <Button>Share</Button>
  <Popover>
    <Dialog aria-label="Share">Anyone with the link can read this project.</Dialog>
  </Popover>
</PopoverTrigger>
```

## Props

| Name | Type | Default | What it does |
| --- | --- | --- | --- |
| placement | `Placement` | `"bottom"` | Side of the control it opens on. |
| offset | `number` | `4` | Distance from the control. |

## Keyboard

| Key | What it does |
| --- | --- |
| Enter, Space | Opens the panel. |
| Escape | Closes the panel. |
