# Toggle button group

One choice out of two to five, visible all at once. This site uses it to sort the overview.

Behavior: [React Aria ToggleButtonGroup](https://react-aria.adobe.com/ToggleButtonGroup)

```tsx
<ToggleButtonGroup aria-label="Range" defaultSelectedKeys={["week"]}>
  <ToggleButton id="day">Day</ToggleButton>
  <ToggleButton id="week">Week</ToggleButton>
  <ToggleButton id="month">Month</ToggleButton>
</ToggleButtonGroup>
```

## Installation

```bash
npx marmurui add toggle-button-group
```

### Usage

```tsx
import { ToggleButton, ToggleButtonGroup } from "@/components/toggle-button-group"

<ToggleButtonGroup aria-label="Range" defaultSelectedKeys={["day"]}>
  <ToggleButton id="day">Day</ToggleButton>
  <ToggleButton id="week">Week</ToggleButton>
</ToggleButtonGroup>
```

## Props

| Name | Type | Default | What it does |
| --- | --- | --- | --- |
| selectedKeys | `Iterable<Key>` |  | Ids of the chosen options, when you control them. |
| onSelectionChange | `(keys: Set<Key>) => void` |  | Runs when the choice changes. |
| size | `"lg" \| "md" \| "sm"` | `"md"` | Height 40, 32 or 24. |

## Keyboard

| Key | What it does |
| --- | --- |
| Tab | Moves into the group and out of it. |
| ←, → | Move between the options. |
| Enter, Space | Picks the option. |
