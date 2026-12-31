# Toast

A short message in the corner about something that just happened.

Behavior: [React Aria Toast](https://react-aria.adobe.com/Toast)

It goes away by itself after 5 seconds. The time stops while the pointer is over it.

```tsx
<Button onPress={() => toast({ title: "Changes saved", color: "success" })}>
  Save
</Button>
```

## Installation

```bash
npx marmurui add toast
```

### Usage

```tsx
import { Button } from "@/components/button"
import { ToastRegion, toast } from "@/components/toast"

// Once, at the root of the app
<ToastRegion />

// Anywhere
<Button onPress={() => toast({ title: "Saved" })}>Save</Button>
```

## Examples

### With a button

It stays until people press the button or close it.

```tsx
<Button
  variant="tertiary"
  onPress={() => toast({
    title: "Invoice moved to trash",
    action: { label: "Undo", onPress: () => restore() },
  })}
>
  Delete Invoice
</Button>
```

### Colors

The color is only in the icon. An error stays until it is closed.

```tsx
toast({ title: "Tom joined the project", color: "info" })
toast({ title: "Payment received", color: "success" })
toast({ title: "Storage is almost full", color: "warning" })
toast({ title: "Could not upload the file", description: "It is larger than 20 MB.", color: "error" })
```

## Props

| Name | Type | Default | What it does |
| --- | --- | --- | --- |
| title | `ReactNode` |  | What happened, in a few words. |
| description | `ReactNode` |  | A line under the title. |
| color | `"info" \| "success" \| "warning" \| "error"` |  | Adds an icon in this color. |
| action | `{ label: string; onPress: () => void }` |  | One button. A press also closes the message. |
| timeout | `number` | `5000` | Milliseconds on the screen. 0 keeps it until it is closed, as with errors and messages with a button. |

## Keyboard

| Key | What it does |
| --- | --- |
| F6 | Moves to the messages and back to the page. |
| Tab | Moves through the messages and their buttons. |
| Enter, Space | Presses the button. |
