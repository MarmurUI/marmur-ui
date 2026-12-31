# Sidebar

The main navigation of an app, along the left edge. The list on the left of this page is this component.

Behavior: [React Aria Disclosure](https://react-aria.adobe.com/Disclosure)

The list scrolls on its own and brings the current page into view.

```tsx
<Sidebar aria-label="Workspace">
  <SidebarSection title="Workspace">
    <SidebarItem href="/">Overview</SidebarItem>
    <SidebarItem href="/projects" isCurrent>Projects</SidebarItem>
    <SidebarItem href="/invoices">Invoices</SidebarItem>
  </SidebarSection>
  <SidebarSection title="Settings">
    <SidebarItem href="/people">People</SidebarItem>
    <SidebarItem href="/integrations">Integrations</SidebarItem>
    <SidebarItem href="/keys">API keys</SidebarItem>
  </SidebarSection>
</Sidebar>
```

## Installation

```bash
npx marmurui add sidebar
```

### Usage

```tsx
import { Sidebar, SidebarGroup, SidebarItem } from "@/components/sidebar"

<Sidebar aria-label="Workspace">
  <SidebarGroup title="Finance" defaultExpanded>
    <SidebarItem href="/invoices" isCurrent>Invoices</SidebarItem>
    <SidebarItem href="/payments">Payments</SidebarItem>
  </SidebarGroup>
</Sidebar>
```

## Examples

### Groups that open

The whole row opens the group. A line on the left shows what is inside.

```tsx
<Sidebar aria-label="Workspace">
  <SidebarGroup title="Finance" defaultExpanded>
    <SidebarItem href="/invoices" isCurrent>Invoices</SidebarItem>
    <SidebarItem href="/payments">Payments</SidebarItem>
    <SidebarItem href="/reports">Reports</SidebarItem>
  </SidebarGroup>
  <SidebarGroup title="Settings">
    <SidebarItem href="/people">People</SidebarItem>
    <SidebarItem href="/keys">API keys</SidebarItem>
  </SidebarGroup>
</Sidebar>
```

## Props

| Name | Type | Default | What it does |
| --- | --- | --- | --- |
| aria-label | `string` |  | Name of the navigation for screen readers. |
| header | `ReactNode` |  | Stays above the list, for a search field. |
| title | `string` |  | Name of a SidebarSection or a SidebarGroup. |
| defaultExpanded | `boolean` | `false` | Opens a SidebarGroup at first. |
| isExpanded | `boolean` |  | Controlled state of a SidebarGroup, with onExpandedChange. |
| isCurrent | `boolean` | `false` | Marks the SidebarItem of the open page. |

## Keyboard

| Key | What it does |
| --- | --- |
| Tab | Moves to the next page or group. |
| Enter | Opens the page. |
| Enter, Space | On a group: opens or closes it. |
