/* The look shared by Tabs and Toggle button group. Same height, radius, text size and side padding as a field of the same size. */
export const segmentSizes = {
  lg: "h-(--size-control-lg) text-sm [--segments-radius:var(--radius-control-lg)] [--segments-x:0.625rem]",
  md: "h-(--size-control-md) text-sm [--segments-radius:var(--radius-control-md)] [--segments-x:0.5rem]",
  sm: "h-(--size-control-sm) text-xs [--segments-radius:var(--radius-control-sm)] [--segments-x:0.375rem]",
}

export const segmentList = "isolate inline-flex gap-0.5 self-start rounded-(--segments-radius) bg-tertiary p-0.5"

/* The inner corner is the outer one minus the padding, so the two curves run parallel */
export const segment =
  "focus-ring relative flex cursor-pointer items-center gap-1.5 rounded-[calc(var(--segments-radius)-0.125rem)] px-(--segments-x) font-semibold whitespace-nowrap text-tertiary transition-colors duration-100 select-none hover:text-secondary data-[selected]:text-primary data-[disabled]:cursor-not-allowed data-[disabled]:text-quaternary"

/* The plate under the chosen one. It lies under the text of every segment and slides to the next choice */
export const segmentPlate =
  "absolute inset-0 -z-1 rounded-[inherit] bg-primary shadow-sm transition-[translate,width,height] duration-200 ease-out dark:bg-quaternary"
