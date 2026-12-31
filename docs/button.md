# Button

Starts an action: save, publish, delete.

Behavior: [React Aria Button](https://react-aria.adobe.com/Button)

```tsx
<Button>Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="tertiary">Tertiary</Button>
<Button variant="quaternary">Quaternary</Button>
<Button variant="link">Link Button</Button>

<Button><PlusIcon />With an Icon</Button>
<Button variant="tertiary" isPending><PlusIcon />Loading</Button>
<Button destructive><TrashIcon />Delete</Button>
```

## Installation

```bash
npx marmurui add button
```

### Usage

```tsx
import { Button } from "@/components/button"

<Button onPress={() => alert("Saved")}>Save</Button>
```

## Examples

### Styles

Gradient is the usual one: a light gradient and a small shadow. Raised keeps only the shadow, flat has neither. Do not mix two styles on one screen.

```tsx
<Button>Gradient</Button>
<Button look="raised">Raised</Button>
<Button look="flat">Flat</Button>
```

### Primary

The main action. One per screen or window.

```tsx
<Button>Primary</Button>
<Button><PlusIcon />Primary</Button>
<Button iconOnly aria-label="New project"><PlusIcon /></Button>
```

### Secondary

A grey fill and a light border. For the action next to the main one: Cancel beside Save.

```tsx
<Button variant="secondary">Secondary</Button>
<Button variant="secondary"><PencilIcon />Secondary</Button>
<Button variant="secondary" iconOnly aria-label="Edit"><PencilIcon /></Button>
```

### Tertiary

One step quieter, with the border of a field. For buttons that repeat, for toolbars and for a row with fields.

```tsx
<Button variant="tertiary">Tertiary</Button>
<Button variant="tertiary"><UserIcon />Tertiary</Button>
<Button variant="tertiary" iconOnly aria-label="Share"><UserIcon /></Button>
```

### Quaternary

The quietest one. It has no background until you point at it.

```tsx
<Button variant="quaternary">Quaternary</Button>
<Button variant="quaternary"><CrossSIcon />Quaternary</Button>
<Button variant="quaternary" iconOnly aria-label="Clear"><CrossSIcon /></Button>
```

### Link button

The lightest action: only the text, as tall as the line it stands in. It does something here and opens no page.

```tsx
<Button variant="link">Show More</Button>
<Button variant="link"><PlusIcon />Add a Row</Button>
```

### Delete

For actions that remove something. The same levels in red.

```tsx
<Button destructive>Delete</Button>
<Button destructive variant="secondary">Delete</Button>
<Button destructive variant="tertiary">Delete</Button>
<Button destructive variant="quaternary">Delete</Button>
<Button destructive variant="link">Delete</Button>
```

### With an icon

Before the text or after it. There is less space on the side of the icon, so the button looks balanced.

```tsx
<Button variant="tertiary"><PlusIcon />Add People</Button>
<Button variant="tertiary">Continue<ArrowRightIcon /></Button>
```

### Next to a field

Tertiary has the border of a field, so they look like one set.

```tsx
<SearchField aria-label="Search people" placeholder="Search people" />
<Button variant="tertiary">Filter</Button>
<Button>Invite</Button>
```

### Icon only

A square button: 40, 32, 24, 20 and 16. Always add an aria-label.

```tsx
<Button size="lg" iconOnly aria-label="Edit"><PencilIcon /></Button>
<Button size="md" iconOnly aria-label="Edit"><PencilIcon /></Button>
<Button size="sm" iconOnly aria-label="Edit"><PencilIcon /></Button>
<Button size="xs" iconOnly aria-label="Edit"><PencilIcon /></Button>
<Button size="2xs" iconOnly aria-label="Edit"><PencilIcon /></Button>
```

### Loading

The spinner takes the place of the icon or covers the text, so the button keeps its width.

```tsx
<Button isPending>Publish</Button>
<Button isPending variant="tertiary"><PlusIcon />Saving</Button>
<Button isPending iconOnly variant="tertiary" aria-label="Edit"><PencilIcon /></Button>
```

### Hover

Under the pointer. The look is held in place here.

```tsx
<Button>Primary</Button>
<Button variant="secondary">Secondary</Button>
```

### Focus

Reached with the keyboard. The look is held in place here.

```tsx
<Button>Primary</Button>
<Button variant="secondary">Secondary</Button>
```

### Disabled

The action is not available now. Say near the button why.

```tsx
<Button isDisabled>Primary</Button>
<Button isDisabled variant="secondary">Secondary</Button>
```

### Sizes

40 for forms and windows, 32 for dense screens, 24, 20 and 16 inside tables and other components.

```tsx
<Button size="lg">Button lg (40)</Button>
<Button size="md">Button md (32)</Button>
<Button size="sm">Button sm (24)</Button>
<Button size="xs">Button xs (20)</Button>
<Button size="2xs">Button 2xs (16)</Button>
```

### Full width

As wide as the window or the card it is in.

```tsx
<Button fullWidth>Upgrade</Button>
<Button fullWidth variant="secondary">Maybe Later</Button>
```

### Split button

The left part does the usual thing, the right part opens the other ways to do it. A ButtonGroup with a Dropdown inside.

```tsx
<ButtonGroup variant="primary" aria-label="Publish">
  <Button>Publish</Button>
  <Dropdown>
    <Button iconOnly aria-label="More ways to publish"><ChevronDownIcon /></Button>
    <DropdownMenu placement="bottom end">
      <DropdownItem>Schedule</DropdownItem>
      <DropdownItem>Publish as draft</DropdownItem>
    </DropdownMenu>
  </Dropdown>
</ButtonGroup>
```

### Joined

Two or three equal actions in one shape. See Button group.

```tsx
<ButtonGroup aria-label="Decision">
  <Button>Decline</Button>
  <Button>Accept</Button>
</ButtonGroup>
```

### Social

Sign in with another account. The logos keep their own colors. See Social button.

```tsx
<SocialButton brand="google" />
<SocialButton brand="apple" />
<SocialButton brand="github" iconOnly />
```

## Props

| Name | Type | Default | What it does |
| --- | --- | --- | --- |
| variant | `"primary" \| "secondary" \| "tertiary" \| "quaternary" \| "link"` | `"primary"` | Level of emphasis. |
| size | `"lg" \| "md" \| "sm" \| "xs" \| "2xs"` | `"lg"` | Height 40, 32, 24, 20 or 16. |
| look | `"gradient" \| "raised" \| "flat"` | `"gradient"` | Shadow and gradient of primary, secondary and tertiary. |
| destructive | `boolean` | `false` | Red look for actions that remove something. |
| iconOnly | `boolean` | `false` | Square button with one icon. |
| fullWidth | `boolean` | `false` | As wide as the place it is in. |
| href | `string` |  | Opens a page. The button becomes a link and keeps its look. |
| isPending | `boolean` | `false` | Shows a spinner and ignores presses. The button keeps focus. |
| isDisabled | `boolean` | `false` | Turns the button off. |
| onPress | `(e: PressEvent) => void` |  | Mouse, touch, Enter and Space. |

## Keyboard

| Key | What it does |
| --- | --- |
| Enter, Space | Presses the button. |
| Tab | Moves to the next control. |
