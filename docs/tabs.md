# Tabs

Switches between views of the same thing without leaving the page.

Behavior: [React Aria Tabs](https://react-aria.adobe.com/Tabs)

Primary for a small choice inside a page. Underline for the main sections of a page.

```tsx
<Tabs>
  <TabList aria-label="Projects">
    <Tab id="all">All</Tab>
    <Tab id="active">Active</Tab>
    <Tab id="archived">Archived</Tab>
  </TabList>
</Tabs>
<Tabs>
  <TabList variant="underline" aria-label="Projects">
    <Tab id="all">All</Tab>
    <Tab id="active">Active</Tab>
    <Tab id="archived">Archived</Tab>
  </TabList>
</Tabs>
```

## Installation

```bash
npx marmurui add tabs
```

### Usage

```tsx
import { Tab, TabList, TabPanel, Tabs } from "@/components/tabs"

<Tabs>
  <TabList aria-label="Project">
    <Tab id="files">Files</Tab>
    <Tab id="people">People</Tab>
  </TabList>
  <TabPanel id="files">12 files</TabPanel>
  <TabPanel id="people">3 people</TabPanel>
</Tabs>
```

## Examples

### Sizes

The same three heights as buttons and fields, so they line up in one row.

```tsx
<Tabs>
  <TabList size="lg" aria-label="Projects">
    <Tab id="all">All</Tab>
    <Tab id="active">Active</Tab>
    <Tab id="archived">Archived</Tab>
  </TabList>
</Tabs>
<Tabs>
  <TabList size="md" aria-label="Projects">
    <Tab id="all">All</Tab>
    <Tab id="active">Active</Tab>
    <Tab id="archived">Archived</Tab>
  </TabList>
</Tabs>
<Tabs>
  <TabList size="sm" aria-label="Projects">
    <Tab id="all">All</Tab>
    <Tab id="active">Active</Tab>
    <Tab id="archived">Archived</Tab>
  </TabList>
</Tabs>
```

### With icons

```tsx
<Tabs>
  <TabList aria-label="Workspace">
    <Tab id="people"><UserIcon />People</Tab>
    <Tab id="messages"><LetterIcon />Messages</Tab>
  </TabList>
</Tabs>
```

### With a number

```tsx
<Tabs>
  <TabList aria-label="Invoices">
    <Tab id="open">Open <Badge size="xs">12</Badge></Tab>
    <Tab id="paid">Paid <Badge size="xs">86</Badge></Tab>
  </TabList>
</Tabs>
```

### Full width

All tabs get the same width. Good for a phone or a narrow window.

```tsx
<Tabs>
  <TabList fullWidth aria-label="Projects">
    <Tab id="all">All</Tab>
    <Tab id="active">Active</Tab>
    <Tab id="archived">Archived</Tab>
  </TabList>
</Tabs>
```

### With content

Each tab opens its own panel. The arrow keys move between tabs.

```tsx
<Tabs>
  <TabList fullWidth aria-label="Settings">
    <Tab id="profile">Profile</Tab>
    <Tab id="alerts">Alerts</Tab>
  </TabList>
  <TabPanel id="profile">
    <Input label="Name" defaultValue="Dana Miles" />
  </TabPanel>
  <TabPanel id="alerts">
    <Switch defaultSelected>Email updates</Switch>
  </TabPanel>
</Tabs>
```

### Hover

Under the pointer. The look is held in place here.

```tsx
<Tabs>
  <TabList aria-label="Projects">
    <Tab id="all">All</Tab>
    <Tab id="active">Active</Tab>
  </TabList>
</Tabs>
```

### Focus

Reached with the keyboard. The look is held in place here.

```tsx
<Tabs>
  <TabList aria-label="Projects">
    <Tab id="all">All</Tab>
    <Tab id="active">Active</Tab>
  </TabList>
</Tabs>
```

### Disabled

The view exists but cannot be opened now.

```tsx
<Tabs>
  <TabList aria-label="Projects">
    <Tab id="all">All</Tab>
    <Tab id="active" isDisabled>Active</Tab>
  </TabList>
</Tabs>
```

## Props

| Name | Type | Default | What it does |
| --- | --- | --- | --- |
| variant | `"primary" \| "underline"` | `"primary"` | On TabList. A filled row or a line. |
| size | `"lg" \| "md" \| "sm"` | `"lg"` | Height 40, 32 or 24. |
| fullWidth | `boolean` | `false` | On TabList. Tabs of the same width across the whole place. |
| selectedKey | `Key` |  | On Tabs. Controlled state. |
| onSelectionChange | `(key: Key) => void` |  | On Tabs. Runs when another tab opens. |
| isDisabled | `boolean` | `false` | On Tab. Turns one tab off. |

## Keyboard

| Key | What it does |
| --- | --- |
| ←, → | Open the tab before or after. |
| Home | Opens the first tab. |
| End | Opens the last tab. |
| Tab | Moves from the tabs to the content. |
