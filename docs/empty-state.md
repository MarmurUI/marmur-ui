# Empty state

Fills the place of a list that has nothing in it yet and says what to do next.

Say what will be here and give one button to begin.

```tsx
<EmptyState
  icon={<FolderIcon />}
  title="No projects yet"
  actions={<Button size="md"><PlusIcon />New Project</Button>}
>
  A project keeps files, people and tasks together.
</EmptyState>
```

## Installation

```bash
npx marmurui add empty-state
```

### Usage

```tsx
import { Button } from "@/components/button"
import { EmptyState } from "@/components/empty-state"

<EmptyState title="No projects yet" actions={<Button size="md">New Project</Button>}>
  Projects keep files and people together.
</EmptyState>
```

## Examples

### Nothing found

Name what people looked for and offer a way back.

```tsx
<EmptyState
  icon={<SearchIcon />}
  title="Nothing for “invoise”"
  actions={<Button size="md" variant="tertiary">Clear Search</Button>}
>
  Check the spelling or try a shorter word.
</EmptyState>
```

### All done

When empty is good news, a title is enough.

```tsx
<EmptyState icon={<InboxIcon />} title="You have read everything" />
```

## Props

| Name | Type | Default | What it does |
| --- | --- | --- | --- |
| title | `ReactNode` |  | What is going on, in a few words. |
| icon | `ReactNode` |  | In a small frame above the title. |
| actions | `ReactNode` |  | One or two buttons. |
| children | `ReactNode` |  | A line or two under the title. |
