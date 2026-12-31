# Modal

A window above the page for a short task. The buttons sit closer to the corner than the text sits to the edges.

Behavior: [React Aria Modal](https://react-aria.adobe.com/Modal)

```tsx
<ModalTrigger>
  <Button variant="tertiary">Rename Project</Button>
  <Modal
    title="Rename project"
    description="Everyone on the team sees the new name."
    actions={<>
      <Button slot="close" variant="secondary">Cancel</Button>
      <Button slot="close">Save</Button>
    </>}
  >
    <Input label="Name" defaultValue="Marmur" />
  </Modal>
</ModalTrigger>
```

## Installation

```bash
npx marmurui add modal
```

### Usage

```tsx
import { Button } from "@/components/button"
import { Input } from "@/components/input"
import { Modal, ModalTrigger } from "@/components/modal"

<ModalTrigger>
  <Button>Rename</Button>
  <Modal title="Rename project" actions={<Button slot="close">Save</Button>}>
    <Input label="Name" />
  </Modal>
</ModalTrigger>
```

## Examples

### Large

400 wide by default, 768 with lg: for code, tables and long text.

```tsx
<ModalTrigger>
  <Button variant="tertiary">View Invoices</Button>
  <Modal size="lg" title="Invoices">
    <Table label="Invoices" columns={["Project", "Amount"]} end={[1]} rows={[["Website", "$1,200"], ["Logo", "$860"]]} />
  </Modal>
</ModalTrigger>
```

### Open from code

Without ModalTrigger, when a menu, a shortcut or an answer from the server opens it.

```tsx
const [isOpen, setOpen] = useState(false)

<Button variant="tertiary" onPress={() => setOpen(true)}>Show Key</Button>
<Modal title="Your key is ready" isOpen={isOpen} onOpenChange={setOpen} actions={<Button slot="close">Done</Button>} />
```

### Form

The buttons stand outside the form, so the save button names it by id. Enter in a field sends it too, and the window closes only when the form is valid.

```tsx
const [isOpen, setOpen] = useState(false)

<Modal
  title="New project"
  isOpen={isOpen}
  onOpenChange={setOpen}
  actions={<>
    <Button slot="close" variant="secondary">Cancel</Button>
    <Button type="submit" form="new-project">Create</Button>
  </>}
>
  <form
    id="new-project"
    onSubmit={(e) => {
      e.preventDefault()
      save(new FormData(e.currentTarget))
      setOpen(false)
    }}
  >
    <Input label="Name" name="name" isRequired autoFocus />
  </form>
</Modal>
```

## Props

| Name | Type | Default | What it does |
| --- | --- | --- | --- |
| title | `ReactNode` |  | Heading of the window. |
| description | `ReactNode` |  | Text under the title. |
| actions | `ReactNode` |  | Buttons, always on the right. |
| size | `"md" \| "lg"` | `"md"` | 400 or 768 wide. |
| isOpen | `boolean` |  | Open or closed, when your code decides. No trigger is needed then. |
| onOpenChange | `(isOpen: boolean) => void` |  | Called when the window opens or closes itself. |
| isDismissable | `boolean` | `true` | Closes on a click outside. |

## Keyboard

| Key | What it does |
| --- | --- |
| Tab | Moves through the controls inside and does not leave the window. |
| Shift, Tab | Moves back. |
| Escape | Closes the window and returns to the button that opened it. |
