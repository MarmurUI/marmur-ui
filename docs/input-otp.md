# Input OTP

A one-time code from a message or an app, one box for each digit.

Paste the whole code or let the phone fill it in from a message.

```tsx
<InputOTP label="Code from the email" hint="Six digits, good for 10 minutes" />
```

## Installation

```bash
npx marmurui add input-otp
```

### Usage

```tsx
import { InputOTP } from "@/components/input-otp"

<InputOTP label="Code" onComplete={(code) => console.log(code)} />
```

## Examples

### Two groups

Easier to check against the message.

```tsx
<InputOTP label="Code from the app" groups={[3, 3]} />
```

### Sizes

```tsx
<InputOTP aria-label="Large" size="lg" />
<InputOTP aria-label="Medium" size="md" />
```

### Error, success and disabled

```tsx
<InputOTP label="Code" isInvalid errorMessage="This code does not match" />
<InputOTP label="Code" status="success" hint="The code is right" />
<InputOTP label="Code" isDisabled />
```

## Props

| Name | Type | Default | What it does |
| --- | --- | --- | --- |
| groups | `number[]` | `[6]` | Digits in each group. [3, 3] puts a dash in the middle. |
| onComplete | `(code: string) => void` |  | Runs when the last digit is in. |
| value | `string` |  | The code, when you control it. |
| onChange | `(code: string) => void` |  | Every digit. |
| variant | `"primary" \| "secondary"` | `"primary"` | White with a border, or filled. |
| size | `"lg" \| "md"` | `"lg"` | Height 40 or 32. |
| label | `ReactNode` |  | Name of the field, above it. |
| hint | `ReactNode` |  | Help text under the field. The error replaces it. |
| errorMessage | `ReactNode` |  | Text shown while the field is invalid. |
| isInvalid | `boolean` | `false` | Marks the value as wrong. |
| status | `"warning" \| "success"` |  | Yellow or green border and hint. An error wins over it. |
| look | `"raised" \| "flat"` | `"raised"` | With a small shadow or without it. |
| isDisabled | `boolean` | `false` | Turns the field off. |

## Keyboard

| Key | What it does |
| --- | --- |
| 0–9 | Fills the next box. |
| Backspace | Clears the last box. |
| Ctrl, V | Pastes the whole code. Spaces and dashes are dropped. |
