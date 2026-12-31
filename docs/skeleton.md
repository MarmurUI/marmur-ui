# Skeleton

Grey shapes in place of content that is still loading.

Repeat the shape of what loads, so nothing jumps when it arrives.

```tsx
<div className="flex items-center gap-3">
  <Skeleton className="size-10 rounded-full" />
  <SkeletonText lines={2} className="text-sm" />
</div>
```

## Installation

```bash
npx marmurui add skeleton
```

### Usage

```tsx
import { Skeleton } from "@/components/skeleton"

<Skeleton className="h-8 w-40" />
```

## Examples

### Before and after

Press the button to see the swap.

```tsx
{isLoading ? (
  <div className="flex items-center gap-3">
    <Skeleton className="size-10 rounded-full" />
    <SkeletonText lines={2} className="text-sm" />
  </div>
) : (
  <p>Anna Kovalenko</p>
)}
```

### Text

Lines are as tall as the text they stand for. The last one is shorter.

```tsx
<SkeletonText lines={4} className="text-md" />
```

### Card

```tsx
<Card title={<Skeleton className="my-1 h-4 w-32" />}>
  <SkeletonText lines={3} />
</Card>
```

## Props

| Name | Type | Default | What it does |
| --- | --- | --- | --- |
| className | `string` |  | Size and rounding of the shape. On SkeletonText: the text size. |
| lines | `number` | `3` | On SkeletonText: how many lines. |
