"use client"

import { cn } from "@/libs/cn"
import { CloseButton, Modal, ModalProps } from "@mantine/core"
import { useMediaQuery } from "@mantine/hooks"
import { useEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"

export interface ResponsiveModalProps extends Omit<ModalProps, "fullScreen"> {
  /**
   * Whether the modal is open
   */
  opened: boolean

  /**
   * Function to close the modal
   */
  onClose: () => void

  /**
   * Modal title
   */
  title?: React.ReactNode

  /**
   * Modal children
   */
  children: React.ReactNode

  /**
   * Maximum height for mobile view as percentage of viewport height (e.g., 80 = 80%)
   * @default 80
   */
  mobileMaxHeight?: number

  /**
   * Whether to show the handle/bar at the top of mobile modal
   * @default true
   */
  showMobileHandle?: boolean

  /**
   * Custom class names for different parts of the component
   */
  classNames?: {
    root?: string
    overlay?: string
    content?: string
    header?: string
    title?: string
    body?: string
    mobileHandle?: string
  }

  /**
   * Whether to trap focus within the modal
   * @default true
   */
  trapFocus?: boolean

  /**
   * Whether to return focus to the element that was focused before the modal was opened
   * @default true
   */
  returnFocus?: boolean
}

/**
 * ResponsiveModal component that behaves like a standard modal on desktop
 * and slides up from the bottom on mobile devices.
 */
export default function ResponsiveModal({
  opened,
  onClose,
  title,
  children,
  mobileMaxHeight = 80,
  showMobileHandle = true,
  classNames,
  trapFocus = true,
  returnFocus = true,
  ...props
}: ResponsiveModalProps) {
  const isMobile = useMediaQuery("(max-width: 768px)")
  const [isMounted, setIsMounted] = useState(false)
  const [touchStart, setTouchStart] = useState<number | null>(null)
  const [touchEnd, setTouchEnd] = useState<number | null>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const previouslyFocused = useRef<HTMLElement | null>(null)

  // Handle mounting for SSR
  useEffect(() => {
    setIsMounted(true)
    return () => setIsMounted(false)
  }, [])

  // Focus management
  useEffect(() => {
    if (opened && trapFocus) {
      previouslyFocused.current = document.activeElement as HTMLElement

      // Focus the first focusable element in the modal
      setTimeout(() => {
        if (contentRef.current) {
          const focusableElements = contentRef.current.querySelectorAll(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
          )
          if (focusableElements.length > 0) {
            ;(focusableElements[0] as HTMLElement).focus()
          }
        }
      }, 100)
    }

    return () => {
      if (returnFocus && previouslyFocused.current) {
        previouslyFocused.current.focus()
      }
    }
  }, [opened, trapFocus, returnFocus])

  // Handle touch events for swipe-to-dismiss
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientY)
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientY)
  }

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return

    const distance = touchEnd - touchStart
    const isSwipeDown = distance > 100 // Minimum distance to be considered a swipe

    if (isSwipeDown) {
      onClose()
    }

    // Reset values
    setTouchStart(null)
    setTouchEnd(null)
  }

  // Handle keyboard events
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      onClose()
    }

    // Trap focus within modal when Tab is pressed
    if (e.key === "Tab" && contentRef.current && trapFocus) {
      const focusableElements = contentRef.current.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      )

      if (focusableElements.length === 0) return

      const firstElement = focusableElements[0] as HTMLElement
      const lastElement = focusableElements[
        focusableElements.length - 1
      ] as HTMLElement

      if (e.shiftKey && document.activeElement === firstElement) {
        e.preventDefault()
        lastElement.focus()
      } else if (!e.shiftKey && document.activeElement === lastElement) {
        e.preventDefault()
        firstElement.focus()
      }
    }
  }

  // If not mounted yet (SSR), return null
  if (!isMounted) return null

  // For desktop view, use Mantine's Modal
  if (!isMobile) {
    return (
      <Modal
        opened={opened}
        onClose={onClose}
        title={title}
        classNames={{
          root: classNames?.root,
          overlay: classNames?.overlay,
          content: classNames?.content,
          header: classNames?.header,
          title: classNames?.title,
          body: classNames?.body,
        }}
        trapFocus={trapFocus}
        returnFocus={returnFocus}
        transitionProps={{
          transition: "slide-down",
          duration: 300,
          timingFunction: "ease-out",
          exitDuration: 300,
        }}
        zIndex={6000} // High z-index for dropdowns
        {...props}
      >
        {children}
      </Modal>
    )
  }

  // For mobile view, create a custom modal that slides up from the bottom
  return createPortal(
    <div
      className={cn(
        "fixed inset-0 z-[6000] flex items-end justify-center transition-opacity duration-300",
        !opened && "pointer-events-none opacity-0",
        opened && "opacity-100",
        classNames?.root
      )}
      aria-modal='true'
      role='dialog'
      aria-labelledby={title ? "responsive-modal-title" : undefined}
      onKeyDown={handleKeyDown}
    >
      {/* Backdrop/overlay */}
      <div
        className={cn(
          "fixed inset-0 bg-black transition-opacity duration-300",
          opened ? "opacity-50" : "opacity-0",
          classNames?.overlay
        )}
        onClick={onClose}
        aria-hidden='true'
        tabIndex={-1}
      />

      {/* Modal content */}
      <div
        ref={contentRef}
        className={cn(
          "w-full bg-white rounded-t-xl shadow-lg transform transition-transform duration-300 ease-out relative z-[6001]",
          opened ? "translate-y-0" : "translate-y-full",
          classNames?.content
        )}
        style={{ maxHeight: `${mobileMaxHeight}vh` }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {/* Handle/bar for dragging */}
        {showMobileHandle && (
          <div className='flex justify-center pt-2 pb-1' aria-hidden='true'>
            <div
              className={cn(
                "w-10 h-1 bg-gray-300 rounded-full",
                classNames?.mobileHandle
              )}
              role='presentation'
            />
          </div>
        )}

        {/* Header */}
        {title && (
          <div
            className={cn(
              "flex items-center justify-between p-4 border-b",
              classNames?.header
            )}
          >
            <h2
              id='responsive-modal-title'
              className={cn("text-lg font-medium", classNames?.title)}
            >
              {title}
            </h2>
            <CloseButton onClick={onClose} />
          </div>
        )}

        {/* Body with scrollable content */}
        <div
          className={cn(
            "overflow-y-auto p-4 overscroll-contain",
            classNames?.body
          )}
          style={{
            maxHeight: title
              ? `calc(${mobileMaxHeight}vh - ${
                  showMobileHandle ? "3rem" : "2rem"
                } - 3.5rem)`
              : `calc(${mobileMaxHeight}vh - ${
                  showMobileHandle ? "3rem" : "2rem"
                })`,
            WebkitOverflowScrolling: "touch", // For smoother scrolling on iOS
          }}
        >
          {children}
        </div>
      </div>
    </div>,
    document.body
  )
}
