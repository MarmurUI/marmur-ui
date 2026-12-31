import type { ReactNode } from "react"

export function Card({ title, badge, actions, children }: { title: ReactNode; badge?: ReactNode; actions?: ReactNode; children?: ReactNode }) {
  return (
    <section className="w-full rounded-xl border border-tertiary bg-primary_alt text-left shadow-xs">
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-semibold text-primary">{title}</h3>
          {badge}
        </div>
        <div className="mt-1.5 text-md text-tertiary">{children}</div>
      </div>
      {actions && <div className="flex justify-end gap-2 px-4 pb-4">{actions}</div>}
    </section>
  )
}
