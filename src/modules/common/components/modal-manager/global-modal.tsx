"use client"

import { useContext, useEffect, useState } from "react"
import ResponsiveModal from "../responsive-modal"
import { ModalContext } from "./context"
import { ModalState } from "./types"

interface GlobalModalProps {
  /**
   * Current active modal state
   */
  activeModal: ModalState | null

  /**
   * Function to close the modal
   */
  onClose: (id: string) => void
}

/**
 * A global modal component that is reused for all modal content
 * This ensures animations work consistently for both opening and closing
 */
export default function GlobalModal({
  activeModal,
  onClose,
}: GlobalModalProps) {
  const ctx = useContext(ModalContext)
  const [isVisible, setIsVisible] = useState(false)
  const [currentContent, setCurrentContent] = useState<React.ReactNode | null>(
    null
  )
  const [currentTitle, setCurrentTitle] = useState<React.ReactNode | null>(null)
  const [currentProps, setCurrentProps] = useState<any>({})
  const [currentId, setCurrentId] = useState<string | null>(null)

  // Handle modal changes
  useEffect(() => {
    if (activeModal) {
      // If we have a new modal, update content and show it
      setCurrentId(activeModal.id)
      setCurrentTitle(activeModal.title)
      setCurrentProps(activeModal.modalProps || {})

      // Set content based on modal type
      if (activeModal.isContextModal && activeModal.component) {
        const ContextModal = activeModal.component
        setCurrentContent(
          <ContextModal
            context={ctx}
            id={activeModal.id}
            innerProps={activeModal.innerProps || {}}
          />
        )
      } else {
        setCurrentContent(activeModal.children)
      }

      // Show the modal with a slight delay to ensure content is updated
      setTimeout(() => {
        setIsVisible(true)
      }, 50)
    } else {
      // If no active modal, hide it
      setIsVisible(false)

      // Clear content after animation completes
      setTimeout(() => {
        setCurrentContent(null)
        setCurrentTitle(null)
        setCurrentProps({})
        setCurrentId(null)
      }, 300) // Match animation duration
    }
  }, [activeModal, ctx])

  // Handle close
  const handleClose = () => {
    if (currentId) {
      onClose(currentId)
    }
  }

  return (
    <ResponsiveModal
      opened={isVisible}
      onClose={handleClose}
      title={currentTitle}
      {...currentProps}
    >
      {currentContent}
    </ResponsiveModal>
  )
}
