"use client"

import { createContext, useContext } from "react"
import {
  ConfirmModalProps,
  ModalContextType,
  OpenContextModalProps,
  OpenModalProps,
  UpdateContextModalProps,
  UpdateModalProps,
} from "./types"

/**
 * Modal context for managing modals
 */
export const ModalContext = createContext<ModalContextType | null>(null)

/**
 * Hook to use the modal context
 * @returns Modal context
 * @throws Error if used outside of ModalProvider
 */
export function useModals(): ModalContextType {
  const ctx = useContext(ModalContext)

  if (!ctx) {
    throw new Error(
      "useModals hook was called outside of ModalProvider context. Make sure your app is wrapped with ModalProvider component."
    )
  }

  return ctx
}

// Create a store for the context instance to be used by the modals object
let contextInstance: ModalContextType | null = null

/**
 * Set the context instance for the modals object
 * This is called by the ModalProvider
 */
export function setModalContextInstance(instance: ModalContextType) {
  contextInstance = instance
}

/**
 * Standalone modal manager functions
 * These can be imported and used without the useModals hook
 */
export const modals: ModalContextType = {
  labels: {
    confirm: "Confirm",
    cancel: "Cancel",
  },
  openModal: (props: OpenModalProps) => {
    if (!contextInstance) {
      throw new Error(
        "modals.openModal was called outside of ModalProvider context. Make sure your app is wrapped with ModalProvider component."
      )
    }
    return contextInstance.openModal(props)
  },

  openContextModal: <TModal extends string, TProps>(
    props: OpenContextModalProps<TModal, TProps>
  ) => {
    if (!contextInstance) {
      throw new Error(
        "modals.openContextModal was called outside of ModalProvider context. Make sure your app is wrapped with ModalProvider component."
      )
    }
    return contextInstance.openContextModal(props)
  },

  openConfirmModal: (props: ConfirmModalProps) => {
    if (!contextInstance) {
      throw new Error(
        "modals.openConfirmModal was called outside of ModalProvider context. Make sure your app is wrapped with ModalProvider component."
      )
    }
    return contextInstance.openConfirmModal(props)
  },

  closeModal: (modalId: string) => {
    if (!contextInstance) {
      throw new Error(
        "modals.closeModal was called outside of ModalProvider context. Make sure your app is wrapped with ModalProvider component."
      )
    }
    contextInstance.closeModal(modalId)
  },

  closeAllModals: () => {
    if (!contextInstance) {
      throw new Error(
        "modals.closeAllModals was called outside of ModalProvider context. Make sure your app is wrapped with ModalProvider component."
      )
    }
    contextInstance.closeAllModals()
  },

  updateModal: (props: UpdateModalProps) => {
    if (!contextInstance) {
      throw new Error(
        "modals.updateModal was called outside of ModalProvider context. Make sure your app is wrapped with ModalProvider component."
      )
    }
    contextInstance.updateModal(props)
  },

  updateContextModal: <TProps,>(props: UpdateContextModalProps<TProps>) => {
    if (!contextInstance) {
      throw new Error(
        "modals.updateContextModal was called outside of ModalProvider context. Make sure your app is wrapped with ModalProvider component."
      )
    }
    contextInstance.updateContextModal(props)
  },
}
