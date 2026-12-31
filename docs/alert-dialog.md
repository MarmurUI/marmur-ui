# Alert dialog

Asks for a clear answer before something that cannot be undone. A click outside does not close it.

Behavior: [React Aria Modal](https://react-aria.adobe.com/Modal)

```tsx
<ModalTrigger>
  <Button destructive variant="tertiary">Delete Project</Button>
  <AlertDialog
    title="Delete project?"
    description="You cannot get it back."
    actions={<>
      <Button slot="close" variant="secondary">Cancel</Button>
      <Button slot="close" destructive>Delete</Button>
    </>}
  />
</ModalTrigger>
```

## Installation

```bash
npx marmurui add alert-dialog
```

### Usage

```tsx
import { Button } from "@/components/button"
import { AlertDialog, ModalTrigger } from "@/components/modal"

<ModalTrigger>
  <Button destructive>Delete</Button>
  <AlertDialog title="Delete project?" actions={<Button slot="close" destructive>Delete</Button>} />
</ModalTrigger>
```

## Props

| Name | Type | Default | What it does |
| --- | --- | --- | --- |
| title | `ReactNode` |  | The question. |
| description | `ReactNode` |  | What will happen. |
| actions | `ReactNode` |  | Buttons, always on the right. |
| size | `"md" \| "lg"` | `"md"` | 400 or 768 wide. |
| isOpen | `boolean` |  | Open or closed, when your code decides. No trigger is needed then. |
| onOpenChange | `(isOpen: boolean) => void` |  | Called when the window opens or closes itself. |

## Keyboard

| Key | What it does |
| --- | --- |
| Tab | Moves through the controls inside and does not leave the window. |
| Shift, Tab | Moves back. |
| Escape | Closes the window and returns to the button that opened it. |
