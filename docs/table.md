# Table

Rows of records with the same columns.

Behavior: [React Aria Table](https://react-aria.adobe.com/Table)

```tsx
<Table
  label="Invoices"
  columns={["Project", "Status", "Amount"]}
  end={[2]}
  rows={[
    ["Website", <Badge color="success">Paid</Badge>, "$1,200"],
    ["Logo", <Badge color="warning">Pending</Badge>, "$860"],
    ["Icons", <Badge color="error">Declined</Badge>, "$340"],
  ]}
/>
```

## Installation

```bash
npx marmurui add table
```

### Usage

```tsx
import { Table } from "@/components/table"

<Table label="Invoices" columns={["Project", "Amount"]} end={[1]} rows={[["Website", "$1,200"], ["Logo", "$860"]]} />
```

## Props

| Name | Type | Default | What it does |
| --- | --- | --- | --- |
| label | `string` |  | Name of the table for screen readers. |
| columns | `string[]` |  | Header cells. |
| rows | `(ReactNode[] \| { id: string \| number; cells: ReactNode[] })[]` |  | Cells, row by row. Give a row its own id when rows are sorted, added or removed. |
| end | `number[]` | `[]` | Columns aligned to the right, for numbers. |
