# Breadcrumb

Shows where the page sits and leads back up.

Behavior: [React Aria Breadcrumbs](https://react-aria.adobe.com/Breadcrumbs)

```tsx
<Breadcrumb items={[
  { label: "Components", href: "#overview" },
  { label: "Breadcrumb" },
]} />
```

## Installation

```bash
npx marmurui add breadcrumb
```

### Usage

```tsx
import { Breadcrumb } from "@/components/breadcrumb"

<Breadcrumb items={[{ label: "Projects", href: "/projects" }, { label: "Marmur" }]} />
```

## Props

| Name | Type | Default | What it does |
| --- | --- | --- | --- |
| items | `{ label: string; href?: string }[]` |  | The path from the top. The last one is the page that is open now. |

## Keyboard

| Key | What it does |
| --- | --- |
| Tab | Moves to the next link of the path. |
| Enter | Opens the page. |
