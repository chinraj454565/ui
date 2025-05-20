"use client"

import { useCallback, useEffect, useMemo, useState } from "react"
import ConfirmModal from "./confirm-modal"
import ModalContainer from "./container"
import { ModalContext, setModalContextInstance } from "./context"
import {
  ConfirmModalProps,
  ModalProviderProps,
  ModalState,
  OpenContextModalProps,
  OpenModalProps,
  UpdateContextModalProps,
  UpdateModalProps,
} from "./types"

/**
 * Generate a unique ID for modals
 */
const generateId = (): string =>
  `modal-${Math.random().toString(36).substring(2, 9)}`

/**
 * Modal provider component
 */
export function ModalProvider({
  children,
  modals = {},
  labels = { confirm: "Confirm", cancel: "Cancel" },
}: ModalProviderProps) {
  const [modalsState, setModalsState] = useState<ModalState[]>([])

  /**
   * Open a modal with the given settings
   */
  const openModal = useCallback(
    ({ modalId, ...props }: OpenModalProps): string => {
      const id = modalId || generateId()

      setModalsState((current) => [
        ...current,
        {
          id,
          title: props.title,
          children: props.children,
          modalProps: props,
        },
      ])

      return id
    },
    []
  )

  /**
   * Open a context modal with the given settings
   */
  const openContextModal = useCallback(
    <TModal extends string, TProps>({
      modal,
      modalId,
      title,
      innerProps,
      modalProps,
    }: OpenContextModalProps<TModal, TProps>): string => {
      const id = modalId || generateId()
      const component = modals[modal]

      if (!component) {
        throw new Error(
          `Modal component "${modal}" was not found in modals. Make sure you have passed the component to ModalProvider.`
        )
      }

      setModalsState((current) => [
        ...current,
        {
          id,
          isContextModal: true,
          component,
          innerProps: innerProps as Record<string, unknown>,
          title,
          modalProps,
        },
      ])

      return id
    },
    [modals]
  )

  /**
   * Close a modal by id
   */
  const closeModal = useCallback((modalId: string) => {
    setModalsState((current) => current.filter((modal) => modal.id !== modalId))
  }, [])

  /**
   * Open a confirmation modal
   */
  const openConfirmModal = useCallback(
    ({
      title,
      children,
      labels,
      onConfirm,
      onCancel,
      modalProps,
    }: ConfirmModalProps): string => {
      const id = generateId()

      setModalsState((current) => [
        ...current,
        {
          id,
          title,
          children: (
            <ConfirmModal
              confirmLabel={labels?.confirm ?? "Confirm"}
              cancelLabel={labels?.cancel ?? "Cancel"}
              onConfirm={() => {
                onConfirm?.()
                closeModal(id)
              }}
              onCancel={() => {
                onCancel?.()
                closeModal(id)
              }}
            >
              {children}
            </ConfirmModal>
          ),
          modalProps,
        },
      ])

      return id
    },
    [closeModal]
  )

  /**
   * Close all modals
   */
  const closeAllModals = useCallback(() => {
    setModalsState([])
  }, [])

  /**
   * Update a modal by id
   */
  const updateModal = useCallback(({ modalId, ...props }: UpdateModalProps) => {
    setModalsState((current) =>
      current.map((modal) => {
        if (modal.id !== modalId) {
          return modal
        }

        return {
          ...modal,
          title: props.title ?? modal.title,
          children: props.children ?? modal.children,
          modalProps: { ...modal.modalProps, ...props },
        }
      })
    )
  }, [])

  /**
   * Update a context modal by id
   */
  const updateContextModal = useCallback(
    <TProps,>({
      modalId,
      title,
      innerProps,
      modalProps,
    }: UpdateContextModalProps<TProps>) => {
      setModalsState((current) =>
        current.map((modal) => {
          if (modal.id !== modalId) {
            return modal
          }

          return {
            ...modal,
            title: title ?? modal.title,
            innerProps: innerProps
              ? { ...modal.innerProps, ...innerProps }
              : modal.innerProps,
            modalProps: modalProps
              ? { ...modal.modalProps, ...modalProps }
              : modal.modalProps,
          }
        })
      )
    },
    []
  )

  // Create context value
  const contextValue = useMemo(
    () => ({
      openModal,
      openContextModal,
      openConfirmModal,
      closeModal,
      closeAllModals,
      updateModal,
      updateContextModal,
      labels,
    }),
    [
      openModal,
      openContextModal,
      openConfirmModal,
      closeModal,
      closeAllModals,
      updateModal,
      updateContextModal,
      labels,
    ]
  )

  // Set the context instance for the modals object
  useEffect(() => {
    setModalContextInstance(contextValue)
    return () => setModalContextInstance(null as any)
  }, [
    openModal,
    openContextModal,
    openConfirmModal,
    closeModal,
    closeAllModals,
    updateModal,
    updateContextModal,
    contextValue,
  ])

  return (
    <ModalContext.Provider
      value={{
        openModal,
        openContextModal,
        openConfirmModal,
        closeModal,
        closeAllModals,
        updateModal,
        updateContextModal,
        labels,
      }}
    >
      {children}
      <ModalContainer modals={modalsState} onClose={closeModal} />
    </ModalContext.Provider>
  )
}
