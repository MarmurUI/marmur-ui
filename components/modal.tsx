"use client"

import type { ReactNode } from "react"
import { Dialog, DialogTrigger, Heading, Modal as AriaModal, ModalOverlay, type ModalOverlayProps } from "react-aria-components"
import { Button } from "./button"
import { cx } from "./cx"
import { CloseIcon } from "./icons"
import { ScrollArea } from "./scroll-area"

export const ModalTrigger = DialogTrigger

export interface ModalProps extends Omit<ModalOverlayProps, "className" | "children"> {
  title: ReactNode
  /** Text under the title */
  description?: ReactNode
  /** Buttons, always on the right. Use slot="close" on a button that closes. */
  actions?: ReactNode
  children?: ReactNode
  role?: "dialog" | "alertdialog"
  /** md is 400 wide, lg is 768: for code and long text */
  size?: "md" | "lg"
}

/** The look of the window, without behavior. */
export function ModalPanel({ title, description, actions, children }: Omit<ModalProps, "role" | "size">) {
  return (
    <>
      <div className="flex flex-col gap-6 p-6">
        <div className="flex flex-col gap-3 pr-8">
          <Heading slot="title" className="text-h2 font-semibold text-primary">{title}</Heading>
          {description && <p className="text-md text-tertiary">{description}</p>}
        </div>
        {children}
      </div>
      {/* 16 from the edges while the text sits at 24 */}
      {actions && <div className="flex justify-end gap-2 px-4 pb-4">{actions}</div>}
    </>
  )
}

export const modalClass = "relative w-full rounded-2xl border border-secondary_alt bg-primary_alt text-left shadow-xl"

export function Modal({ role = "dialog", size = "md", ...props }: ModalProps) {
  const { title, description, actions, children, ...overlay } = props
  return (
    <ModalOverlay isDismissable={role === "dialog"} {...overlay} className="fixed inset-0 z-50 backdrop">
      <ScrollArea className="h-full" contentClassName="grid min-h-dvh place-items-center p-4">
        <AriaModal className={cx(modalClass, size === "lg" ? "max-w-192" : "max-w-100") + " data-[entering]:animate-pop-in data-[exiting]:animate-pop-out"}>
          <Dialog role={role} className="outline-none">
            <ModalPanel title={title} description={description} actions={actions}>{children}</ModalPanel>
            {role === "dialog" && (
              <Button slot="close" variant="quaternary" size="md" iconOnly aria-label="Close" className="absolute top-4 right-4"><CloseIcon /></Button>
            )}
          </Dialog>
        </AriaModal>
      </ScrollArea>
    </ModalOverlay>
  )
}

export const AlertDialog = (props: Omit<ModalProps, "role">) => <Modal {...props} role="alertdialog" />
