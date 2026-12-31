"use client"

import { Breadcrumb as AriaBreadcrumb, Breadcrumbs, Link } from "react-aria-components"
import { cx } from "./cx"
import { ChevronRightIcon } from "./icons"

/** On a phone only the current page stays: there is no room for the path. */
export function Breadcrumb({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <Breadcrumbs className="flex min-w-0 items-center gap-1.5 text-sm">
      {items.map(({ label, href }, i) => (
        <AriaBreadcrumb key={label} className={cx("flex min-w-0 items-center gap-1.5", i < items.length - 1 && "max-sm:hidden")}>
          <Link href={href} className="focus-ring truncate rounded-sm text-tertiary hover:text-secondary data-[current]:font-semibold data-[current]:text-primary">{label}</Link>
          {i < items.length - 1 && <ChevronRightIcon className="shrink-0 text-fg-tertiary" />}
        </AriaBreadcrumb>
      ))}
    </Breadcrumbs>
  )
}
