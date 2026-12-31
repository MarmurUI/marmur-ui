# Switch

Turns a setting on or off right away, without a save button.

Behavior: [React Aria Switch](https://react-aria.adobe.com/Switch)

```tsx
<Switch defaultSelected hint="Once a day, in one email.">
  Email updates
</Switch>
```

## Installation

```bash
npx marmurui add switch
```

### Usage

```tsx
import { Switch } from "@/components/switch"

<Switch>Email updates</Switch>
```

## Props

| Name | Type | Default | What it does |
| --- | --- | --- | --- |
| hint | `ReactNode` |  | Line under the name. |
| isSelected | `boolean` |  | Controlled state. |
| onChange | `(isSelected: boolean) => void` |  | Runs on every change. |
| isDisabled | `boolean` | `false` | Turns the switch off. |

## Keyboard

| Key | What it does |
| --- | --- |
| Space | Turns the setting on or off. |
| Tab | Moves to the next control. |
