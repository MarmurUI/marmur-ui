# Scroll area

A part of the page that scrolls on its own. The thin bar shows up when you point at the area or scroll it.

The browser does the scrolling, so the wheel, the trackpad, touch and the arrow keys work as usual.

```tsx
<ScrollArea aria-label="Releases" className="h-56 rounded-xl border border-tertiary">
  {releases.map((name) => <p key={name}>{name}</p>)}
</ScrollArea>
```

## Installation

```bash
npx marmurui add scroll-area
```

### Usage

```tsx
import { ScrollArea } from "@/components/scroll-area"

<ScrollArea aria-label="Releases" className="h-56">
  <p>Your long list</p>
</ScrollArea>
```

## Examples

### Horizontal

Turns on by itself when the content is wider than the area.

```tsx
<ScrollArea aria-label="Colors" contentClassName="flex w-max gap-3 p-4">
  {steps.map((step) => <span key={step} className="size-20 rounded-lg bg-tertiary p-2">{step}</span>)}
</ScrollArea>
```

### Under a header

The header stays in place and only the content moves, even when you pull it past the end. This site works the same way.

```tsx
<div className="flex h-56 flex-col rounded-xl border border-tertiary">
  <header className="border-b border-tertiary px-4 py-3">Releases</header>
  <ScrollArea contain aria-label="Releases" className="flex-1">
    {releases.map((name) => <p key={name}>{name}</p>)}
  </ScrollArea>
</div>
```

## Props

| Name | Type | Default | What it does |
| --- | --- | --- | --- |
| className | `string` |  | Size of the area: a height, a maximum height, or flex-1 in a column. |
| contentClassName | `string` |  | Layout and padding of what scrolls. |
| aria-label | `string` |  | Names the area and lets the keyboard reach it. Needed when nothing inside takes focus. |
| contain | `boolean` | `false` | Keeps the page still when the area reaches its end. |
| viewRef | `RefObject<HTMLDivElement>` |  | The part that scrolls, to move it from code. |

## Keyboard

| Key | What it does |
| --- | --- |
| Tab | Moves to the area. |
| ↑, ↓ | Scroll a little. |
| PageUp, PageDown | Scroll by almost the whole height. |
| Home | Scrolls to the start. |
| End | Scrolls to the end. |
