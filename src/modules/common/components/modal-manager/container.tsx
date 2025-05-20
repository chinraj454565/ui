"use client"

import { useContext, useEffect, useState } from "react"
import { ModalContext } from "./context"
import GlobalModal from "./global-modal"
import { ModalState } from "./types"

interface ModalContainerProps {
  /**
   * Modals to render
   */
  modals: ModalState[]

  /**
   * Function to close a modal
   */
  onClose: (id: string) => void
}

/**
 * Container component that manages modals
 */
export default function ModalContainer({
  modals,
  onClose,
}: ModalContainerProps) {
  const ctx = useContext(ModalContext)
  const [activeModal, setActiveModal] = useState<ModalState | null>(null)

  // Update active modal when modals change
  useEffect(() => {
    if (modals.length > 0) {
      // Get the last modal in the array (most recently added)
      const lastModal = modals[modals.length - 1]

      // If it's a context modal, inject the context
      if (lastModal.isContextModal && lastModal.component) {
        const ContextModal = lastModal.component
        const enhancedModal = {
          ...lastModal,
          children: (
            <ContextModal
              context={ctx}
              id={lastModal.id}
              innerProps={lastModal.innerProps || {}}
            />
          ),
        }
        setActiveModal(enhancedModal)
      } else {
        setActiveModal(lastModal)
      }
    } else {
      setActiveModal(null)
    }
  }, [modals, ctx])

  if (!ctx) {
    return null
  }

  return <GlobalModal activeModal={activeModal} onClose={onClose} />
}
