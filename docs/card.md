# Card

Groups content about one thing, with its own title and actions.

```tsx
<Card
  title="Pro plan"
  badge={<Badge color="brand">Active</Badge>}
  actions={<Button variant="tertiary">Change Plan</Button>}
>
  Up to 20 people and every component.
</Card>
```

## Installation

```bash
npx marmurui add card
```

### Usage

```tsx
import { Card } from "@/components/card"

<Card title="Pro plan">Up to 20 people.</Card>
```

## Props

| Name | Type | Default | What it does |
| --- | --- | --- | --- |
| title | `ReactNode` |  | Name of the card. |
| badge | `ReactNode` |  | Status, across from the title. |
| actions | `ReactNode` |  | Buttons at the bottom right. |
