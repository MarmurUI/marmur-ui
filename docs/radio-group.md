# Radio group

One choice from a short list, with every option in view.

Behavior: [React Aria RadioGroup](https://react-aria.adobe.com/RadioGroup)

```tsx
<RadioGroup label="Who can see it" defaultValue="team">
  <Radio value="me">Only me</Radio>
  <Radio value="team">My team</Radio>
  <Radio value="link">Anyone with the link</Radio>
</RadioGroup>
```

## Installation

```bash
npx marmurui add radio-group
```

### Usage

```tsx
import { Radio, RadioGroup } from "@/components/radio-group"

<RadioGroup label="Plan" defaultValue="pro">
  <Radio value="free">Free</Radio>
  <Radio value="pro">Pro</Radio>
</RadioGroup>
```

## Examples

### With hints

A hint says what changes with this option.

```tsx
<RadioGroup label="Notifications" defaultValue="mentions">
  <Radio value="all" hint="Every comment in your projects.">Everything</Radio>
  <Radio value="mentions" hint="Only when someone names you.">Mentions</Radio>
  <Radio value="none" hint="You can still find them in the app.">Nothing</Radio>
</RadioGroup>
```

### Cards

For a choice that matters, such as a plan. All of the card can be pressed.

```tsx
<RadioGroup label="Plan" variant="card" defaultValue="team">
  <Radio value="solo" hint="1 person, 3 projects">Solo, $0</Radio>
  <Radio value="team" hint="Up to 20 people">Team, $24</Radio>
  <Radio value="company" hint="No limits, with support">Company, $90</Radio>
</RadioGroup>
```

### In a row

For two or three short options.

```tsx
<RadioGroup label="Billing" orientation="horizontal" defaultValue="year">
  <Radio value="month">Monthly</Radio>
  <Radio value="year">Yearly</Radio>
</RadioGroup>
```

### Error

```tsx
<RadioGroup label="Reason" isInvalid errorMessage="Choose a reason to go on">
  <Radio value="price">Too expensive</Radio>
  <Radio value="need">Not needed any more</Radio>
</RadioGroup>
```

### Disabled

```tsx
<RadioGroup label="Plan" isDisabled defaultValue="team">
  <Radio value="solo">Solo</Radio>
  <Radio value="team">Team</Radio>
</RadioGroup>
```

## Props

| Name | Type | Default | What it does |
| --- | --- | --- | --- |
| label | `ReactNode` |  | Name of the group, above it. |
| variant | `"plain" \| "card"` | `"plain"` | A card has a border around each option. |
| orientation | `"vertical" \| "horizontal"` | `"vertical"` | One under another or in a row. |
| value | `string` |  | The chosen option, when you control it. |
| onChange | `(value: string) => void` |  | Runs when another option is chosen. |
| hint | `ReactNode` |  | Help text under the group. A Radio has its own hint, under its name. |
| errorMessage | `ReactNode` |  | Text shown while the group is invalid. |
| isInvalid | `boolean` | `false` | Marks the group as wrong. |
| isDisabled | `boolean` | `false` | Turns the group off. A Radio has it too. |

## Keyboard

| Key | What it does |
| --- | --- |
| Tab | Moves to the chosen option, then out of the group. |
| ↑, ↓ | Choose the option before or after. |
| Space | Chooses the option, when none is chosen yet. |
