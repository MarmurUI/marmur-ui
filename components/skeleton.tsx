import { cx } from "./cx"

/** One grey shape. The size and the rounding come from className and should match what loads. */
export function Skeleton({ className }: { className?: string }) {
  return <span aria-hidden="true" className={cx("block shrink-0 animate-pulse bg-quaternary", !className?.includes("rounded") && "rounded-sm", className)} />
}

/** Lines of text. Each one is as tall as a line, so nothing jumps when the text arrives. */
export function SkeletonText({ lines = 3, className = "text-md" }: { lines?: number; className?: string }) {
  return (
    <span aria-hidden="true" className={cx("block w-full", className)}>
      {Array.from({ length: lines }, (_, i) => (
        <span key={i} className="flex h-[1lh] items-center"><Skeleton className={cx("h-[0.7em]", lines > 1 && i === lines - 1 ? "w-3/5" : "w-full")} /></span>
      ))}
    </span>
  )
}
