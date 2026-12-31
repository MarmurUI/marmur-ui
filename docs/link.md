# Link

Leads to another page.

Behavior: [React Aria Link](https://react-aria.adobe.com/Link)

Primary has the brand color and stands out. Secondary has the color of the text and only an underline.

```tsx
<Link href="#button">Primary link</Link>
<Link variant="secondary" href="#button">Secondary link</Link>
```

## Installation

```bash
npx marmurui add link
```

### Usage

```tsx
import { Link } from "@/components/link"

<Link href="/guide">Read the guide</Link>
```

## Examples

### In a sentence

Secondary, so that the sentence stays calm.

```tsx
<p>Not sure which one to pick? <Link variant="secondary" href="#button">See the button page</Link>.</p>
```

## Props

| Name | Type | Default | What it does |
| --- | --- | --- | --- |
| variant | `"primary" \| "secondary"` | `"primary"` | Brand color, or the color of the text around it. |
| href | `string` |  | The page it opens. |
| target | `string` |  | _blank opens a new tab. |

## Keyboard

| Key | What it does |
| --- | --- |
| Enter | Opens the page. |
