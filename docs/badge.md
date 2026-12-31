# Badge

A short status or label next to a name.

```tsx
<Badge>Draft</Badge>
<Badge color="brand">Active</Badge>
<Badge color="success">Paid</Badge>
<Badge color="warning">Pending</Badge>
<Badge color="error">Declined</Badge>
```

## Installation

```bash
npx marmurui add badge
```

### Usage

```tsx
import { Badge } from "@/components/badge"

<Badge color="success">Paid</Badge>
```

## Examples

### Sizes

```tsx
<Badge size="sm">Badge sm (24)</Badge>
<Badge size="xs">Badge xs (20)</Badge>
```

## Props

| Name | Type | Default | What it does |
| --- | --- | --- | --- |
| color | `"neutral" \| "brand" \| "success" \| "warning" \| "error"` | `"neutral"` | Meaning of the status. |
| size | `"sm" \| "xs"` | `"sm"` | Height 24 or 20. |
