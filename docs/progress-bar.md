# Progress bar

How much of a task is done, when you can tell.

Behavior: [React Aria ProgressBar](https://react-aria.adobe.com/ProgressBar)

```tsx
<ProgressBar label="Uploading 12 files" value={64} />
```

## Installation

```bash
npx marmurui add progress-bar
```

### Usage

```tsx
import { ProgressBar } from "@/components/progress-bar"

<ProgressBar label="Uploading" value={64} />
```

## Examples

### Your own number

People understand “14 of 20 GB” better than a percent.

```tsx
<ProgressBar label="Storage" value={14} maxValue={20} valueLabel="14 of 20 GB" />
```

### Colors

Only when the color says something: done, almost full, failed.

```tsx
<ProgressBar label="Backup" value={100} valueLabel="Done" color="success" />
<ProgressBar label="Storage" value={92} color="warning" />
<ProgressBar label="Import" value={38} valueLabel="Stopped" color="error" />
```

### Without a known end

```tsx
<ProgressBar label="Connecting" isIndeterminate />
```

### Thin

Inside a table row or a card, next to other text.

```tsx
<ProgressBar aria-label="Lesson" value={40} size="sm" hideValue />
```

## Props

| Name | Type | Default | What it does |
| --- | --- | --- | --- |
| value | `number` | `0` | How much is done. |
| maxValue | `number` | `100` | How much there is. |
| label | `ReactNode` |  | What is going on, above the line. |
| valueLabel | `ReactNode` |  | Text in place of the percent. |
| hideValue | `boolean` | `false` | Hides the number. |
| color | `"brand" \| "success" \| "warning" \| "error"` | `"brand"` | Color of the done part. |
| size | `"md" \| "sm"` | `"md"` | Thickness 8 or 4. |
| isIndeterminate | `boolean` | `false` | A moving line, when the end is not known. |
