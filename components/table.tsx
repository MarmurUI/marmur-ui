"use client"

import type { ReactNode } from "react"
import { Cell, Column, Row, Table as AriaTable, TableBody, TableHeader } from "react-aria-components"
import { cx } from "./cx"
import { ScrollArea } from "./scroll-area"

/** The first column names the row. A row is its cells, or { id, cells } when rows move: then the focus stays on its row. */
export function Table({ label, columns, rows, end = [] }: { label: string; columns: string[]; rows: (ReactNode[] | { id: string | number; cells: ReactNode[] })[]; end?: number[] }) {
  const align = (i: number) => (end.includes(i) ? "text-right" : "text-left")
  return (
    <ScrollArea className="w-full rounded-xl border border-tertiary bg-primary shadow-xs">
      <AriaTable aria-label={label} className="w-full border-collapse text-sm text-tertiary">
        <TableHeader>
          {columns.map((name, i) => (
            <Column key={name} isRowHeader={i === 0} className={cx("h-9 bg-secondary px-5 text-xs font-normal whitespace-nowrap outline-none", align(i))}>{name}</Column>
          ))}
        </TableHeader>
        <TableBody>
          {rows.map((row) => (Array.isArray(row) ? { cells: row, id: undefined } : row)).map(({ id, cells }, r) => (
            <Row key={id ?? r} id={id} className="border-t border-tertiary -outline-offset-2 outline-focus-ring transition-colors duration-100 data-[focus-visible]:outline-2 hover:bg-secondary">
              {cells.map((cell, i) => (
                <Cell key={i} className={cx("h-12 px-5 py-2.5 outline-none", align(i), i === 0 && "font-semibold text-primary")}>{cell}</Cell>
              ))}
            </Row>
          ))}
        </TableBody>
      </AriaTable>
    </ScrollArea>
  )
}
