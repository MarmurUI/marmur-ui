# Field

Label, control, hint and error as one unit. Input, select and the others already include it.

Behavior: [React Aria Form](https://react-aria.adobe.com/Form)

```tsx
<Input label="Project name" defaultValue="Marmur" hint="Up to 40 characters" />
```

## Installation

```bash
npx marmurui add field
```

### Usage

```tsx
import { Input } from "@/components/input"

<Input label="Project name" hint="Up to 40 characters" />
```

## Examples

### Error

The error takes the place of the hint. Finish the address and it goes away.

```tsx
const [email, setEmail] = useState("dana@")

<Input
  label="Email"
  value={email}
  onChange={setEmail}
  isInvalid={!/^\S+@\S+\.\S+$/.test(email)}
  hint="We only use it to sign you in."
  errorMessage="Enter a full address, like dana@example.com."
/>
```

## Props

| Name | Type | Default | What it does |
| --- | --- | --- | --- |
| label | `ReactNode` |  | Name of the field, above it. |
| hint | `ReactNode` |  | Help text under the field. The error replaces it. |
| errorMessage | `ReactNode` |  | Text shown while the field is invalid. |
