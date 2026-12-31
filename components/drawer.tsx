"use client"

import type { ReactNode } from "react"
import { Dialog, DialogTrigger, Modal, ModalOverlay, type ModalOverlayProps } from "react-aria-components"
import { Button } from "./button"
import { cx } from "./cx"
import { CloseIcon } from "./icons"

export const DrawerTrigger = DialogTrigger

export interface DrawerProps extends Omit<ModalOverlayProps, "className" | "children"> {
  /** Name of the panel for screen readers */
  "aria-label": string
  /** Edge of the screen it is attached to */
  side?: "left" | "right"
  /** Top line, next to the close button */
  header?: ReactNode
  children?: ReactNode
  className?: string
}

export function Drawer({ "aria-label": label, side = "right", header, children, className, ...overlay }: DrawerProps) {
  return (
    <ModalOverlay isDismissable {...overlay} className={cx("fixed inset-0 z-50 flex backdrop", side === "right" && "justify-end", className)}>
      <Modal className={cx("h-full w-72 max-w-[85vw] border-tertiary bg-primary", side === "right" ? "border-l data-[entering]:animate-slide-in-right data-[exiting]:animate-slide-out-right" : "border-r data-[entering]:animate-slide-in-left data-[exiting]:animate-slide-out-left")}>
        <Dialog aria-label={label} className="flex h-full flex-col outline-none">
          <div className="flex h-16 shrink-0 items-center justify-between gap-3 pr-3 pl-7">
            <div className="min-w-0 text-md font-semibold text-primary">{header}</div>
            <Button slot="close" variant="quaternary" iconOnly aria-label="Close"><CloseIcon /></Button>
          </div>
          {children}
        </Dialog>
      </Modal>
    </ModalOverlay>
  )
}
