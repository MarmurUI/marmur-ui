# Accordion

Sections that open and close one under another, for questions and answers or rare settings.

Behavior: [React Aria DisclosureGroup](https://react-aria.adobe.com/DisclosureGroup)

Opening one section closes the other.

```tsx
<Accordion defaultExpandedKeys={["refund"]}>
  <AccordionItem id="refund" title="Can I get a refund?">
    Yes, within 30 days of the payment.
  </AccordionItem>
  <AccordionItem id="team" title="Can I add my team later?">
    Yes. You pay only for the days that are left in the month.
  </AccordionItem>
  <AccordionItem id="data" title="What happens to my files if I leave?">
    You can download them for 90 days. After that we delete them.
  </AccordionItem>
</Accordion>
```

## Installation

```bash
npx marmurui add accordion
```

### Usage

```tsx
import { Accordion, AccordionItem } from "@/components/accordion"

<Accordion>
  <AccordionItem id="refund" title="Can I get a refund?">Yes, within 30 days.</AccordionItem>
  <AccordionItem id="team" title="Can I add my team?">Yes, on any plan.</AccordionItem>
</Accordion>
```

## Examples

### Several open

When people compare the answers.

```tsx
<Accordion allowsMultipleExpanded defaultExpandedKeys={["card", "bank"]}>
  <AccordionItem id="card" title="Card">The money arrives at once.</AccordionItem>
  <AccordionItem id="bank" title="Bank transfer">Takes up to three days.</AccordionItem>
</Accordion>
```

### Disabled section

```tsx
<Accordion>
  <AccordionItem id="profile" title="Profile">Name, picture and email.</AccordionItem>
  <AccordionItem id="billing" title="Billing" isDisabled>Only for owners.</AccordionItem>
</Accordion>
```

## Props

| Name | Type | Default | What it does |
| --- | --- | --- | --- |
| defaultExpandedKeys | `string[]` |  | Sections that are open at first, by id. |
| expandedKeys | `string[]` |  | Open sections, when you control them. |
| onExpandedChange | `(keys: Set<Key>) => void` |  | Runs when a section opens or closes. |
| allowsMultipleExpanded | `boolean` | `false` | Lets several sections stay open. |
| title | `ReactNode` |  | On an AccordionItem: the line you press. |
| level | `number` | `3` | On an AccordionItem: the level of the title in the headings of the page. |
| isDisabled | `boolean` | `false` | Turns off the accordion or one AccordionItem. |

## Keyboard

| Key | What it does |
| --- | --- |
| Tab | Moves to the next section. |
| Enter, Space | Opens or closes the section. |
