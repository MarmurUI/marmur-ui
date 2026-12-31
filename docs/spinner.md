# Spinner

Something is loading and there is no telling how long.

Behavior: [React Aria ProgressBar](https://react-aria.adobe.com/ProgressBar)

Takes the color of the text around it.

```tsx
<Spinner />
```

## Installation

```bash
npx marmurui add spinner
```

### Usage

```tsx
import { Spinner } from "@/components/spinner"

<Spinner />
```

## Examples

### In a button

```tsx
<Button isPending>Publish</Button>
```

## Props

| Name | Type | Default | What it does |
| --- | --- | --- | --- |
| aria-label | `string` | `"Loading"` | What is loading, for screen readers. |
| className | `string` |  | Size, 20 by default. |
