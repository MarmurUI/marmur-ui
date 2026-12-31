import type { ReactNode } from "react"

export interface EmptyStateProps {
  title: ReactNode
  icon?: ReactNode
  /** One or two buttons: what to do next */
  actions?: ReactNode
  children?: ReactNode
}

/** Takes the place of a list or a table that has nothing in it yet. */
export function EmptyState({ title, icon, actions, children }: EmptyStateProps) {
  return (
    <div className="flex w-full flex-col items-center px-4 py-8 text-center">
      {icon && <span className="mb-4 grid size-(--size-control-lg) place-items-center rounded-control-lg border border-secondary bg-primary text-fg-secondary shadow-xs dark:bg-tertiary dark:shadow-[inset_0_1px_0_var(--color-bg-quaternary)] [&>svg]:size-5">{icon}</span>}
      <h3 className="text-md font-semibold text-primary">{title}</h3>
      {children && <p className="mt-1 max-w-80 text-sm text-tertiary">{children}</p>}
      {actions && <div className="mt-5 flex flex-wrap justify-center gap-2">{actions}</div>}
    </div>
  )
}
