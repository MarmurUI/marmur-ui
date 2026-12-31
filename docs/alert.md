# Alert

A message inside the page: something failed, worked or needs attention.

```tsx
<Alert title="New version">Reload to get it.</Alert>
<Alert color="success" title="Link copied">Ready to paste.</Alert>
<Alert color="warning" title="Trial ends soon">Three days left.</Alert>
<Alert color="error" title="Could not save">Check the connection and try again.</Alert>
```

## Installation

```bash
npx marmurui add alert
```

### Usage

```tsx
import { Alert } from "@/components/alert"

<Alert title="New version">Reload to get it.</Alert>
```

## Props

| Name | Type | Default | What it does |
| --- | --- | --- | --- |
| color | `"info" \| "success" \| "warning" \| "error"` | `"info"` | What kind of news it is. |
| title | `ReactNode` |  | The message in a few words. |
