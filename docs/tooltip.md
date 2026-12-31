# Tooltip

Names a control when you point at it or reach it with the keyboard.

Behavior: [React Aria Tooltip](https://react-aria.adobe.com/Tooltip)

```tsx
<Tooltip content="Copy link">
  <Button variant="tertiary" iconOnly aria-label="Copy link"><CopyIcon /></Button>
</Tooltip>
```

## Installation

```bash
npx marmurui add tooltip
```

### Usage

```tsx
import { Button } from "@/components/button"
import { Tooltip } from "@/components/tooltip"
import { CopyIcon } from "@marmur/icons"

<Tooltip content="Copy link">
  <Button iconOnly aria-label="Copy link"><CopyIcon /></Button>
</Tooltip>
```

## Examples

### Sides

Above by default. The arrow always points at the control. Without room it opens on the other side.

```tsx
<Tooltip content="Copy link" placement="top">
  <Button variant="tertiary">Top</Button>
</Tooltip>
<Tooltip content="Copy link" placement="right">
  <Button variant="tertiary">Right</Button>
</Tooltip>
<Tooltip content="Copy link" placement="bottom">
  <Button variant="tertiary">Bottom</Button>
</Tooltip>
<Tooltip content="Copy link" placement="left">
  <Button variant="tertiary">Left</Button>
</Tooltip>
```

## Props

| Name | Type | Default | What it does |
| --- | --- | --- | --- |
| content | `ReactNode` |  | The text. |
| placement | `"top" \| "bottom" \| "left" \| "right"` | `"top"` | The side of the control. |
| stay | `boolean` | `false` | Keeps it open after a press, when the text says what happened. |

## Keyboard

| Key | What it does |
| --- | --- |
| Tab | Shows the text when the control gets focus. |
| Escape | Hides the text. |
