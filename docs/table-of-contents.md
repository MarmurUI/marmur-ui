# Table of contents

Lists the sections of a long page and marks the one you are reading. It is on the right of this page.

```tsx
<TableOfContents
  items={[
    { id: "section-installation", title: "Installation" },
    { id: "section-props", title: "Props" },
  ]}
/>
```

## Installation

```bash
npx marmurui add table-of-contents
```

### Usage

```tsx
import { TableOfContents } from "@/components/table-of-contents"

<TableOfContents items={[{ id: "intro", title: "Intro" }, { id: "prices", title: "Prices" }]} />
```

## Props

| Name | Type | Default | What it does |
| --- | --- | --- | --- |
| items | `{ id: string; title: string; nested?: boolean }[]` |  | Sections in page order. The id is the id of the section on the page. Nested ones are parts of the section above. |
| title | `string` | `"On this page"` | Line above the list. |

## Keyboard

| Key | What it does |
| --- | --- |
| Tab | Moves to the next section of the list. |
| Enter, Space | Scrolls to the section. |
