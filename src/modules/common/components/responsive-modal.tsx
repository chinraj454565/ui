"use client"

import { cn } from "@/libs/cn"
import { CloseButton, Modal, ModalProps } from "@mantine/core"
import { useMediaQuery } from "@mantine/hooks"
import { useEffect, useState } from "react"
import { Drawer as VaulDrawer } from "vaul"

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
   * Whether to show the handle/bar at the top of mobile modal
   * @default true
   */
  showMobileHandle?: boolean

  /**
   * Whether this modal is nested inside another modal/drawer
   * This affects z-index and portal behavior
   * @default false
   */
  nested?: boolean

  /**
   * Custom z-index for the modal (useful for nested scenarios)
   * If not provided, will use default values based on nested prop
   */
  zIndex?: number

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
 *
 * Features:
 * - Responsive design (modal on desktop, drawer on mobile)
 * - Nested drawer support with proper z-index management
 * - SSR-safe with proper hydration handling
 * - Customizable styling and behavior
 *
 * @example
 * // Basic usage
 * <ResponsiveModal opened={isOpen} onClose={() => setIsOpen(false)} title="My Modal">
 *   <p>Modal content</p>
 * </ResponsiveModal>
 *
 * @example
 * // Nested modal (higher z-index)
 * <ResponsiveModal opened={isOpen} onClose={() => setIsOpen(false)} nested title="Nested Modal">
 *   <p>This modal will appear above other modals</p>
 * </ResponsiveModal>
 */
export default function ResponsiveModal({
  opened,
  onClose,
  title,
  children,
  showMobileHandle = true,
  nested = false,
  zIndex,
  classNames,
  trapFocus = true,
  returnFocus = true,
  ...props
}: ResponsiveModalProps) {
  const isMobile = useMediaQuery("(max-width: 768px)")
  const [isMounted, setIsMounted] = useState(false)

  // Calculate z-index values based on nested prop and custom zIndex
  const baseZIndex = zIndex || (nested ? 7000 : 6000)
  const overlayZIndex = baseZIndex
  const contentZIndex = baseZIndex + 1

  // Handle mounting for SSR
  useEffect(() => {
    setIsMounted(true)
    return () => setIsMounted(false)
  }, [])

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
        zIndex={baseZIndex} // Dynamic z-index based on nested prop
        {...props}
      >
        {children}
      </Modal>
    )
  }

  // For mobile view, use Vaul drawer
  return (
    <VaulDrawer.Root
      open={opened}
      onOpenChange={(open) => !open && onClose()}
      nested={nested}
    >
      <VaulDrawer.Portal>
        <VaulDrawer.Overlay
          className={cn("fixed inset-0 bg-black/40", classNames?.overlay)}
          style={{ zIndex: overlayZIndex }}
        />
        <VaulDrawer.Content
          className={cn(
            "bg-white flex flex-col rounded-t-[10px] fixed bottom-0 left-0 right-0 outline-none",
            classNames?.content
          )}
          style={{
            maxHeight: `calc(100dvh - 120px)`,
            zIndex: contentZIndex,
          }}
        >
          {/* Handle/bar for dragging */}
          {showMobileHandle && (
            <div className='flex justify-center pt-2 pb-1' aria-hidden='true'>
              <VaulDrawer.Handle
                className={cn(
                  "w-10 h-1 bg-gray-300 rounded-full",
                  classNames?.mobileHandle
                )}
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
              <VaulDrawer.Title
                className={cn("text-lg font-medium", classNames?.title)}
              >
                {title}
              </VaulDrawer.Title>
              <VaulDrawer.Close asChild>
                <CloseButton />
              </VaulDrawer.Close>
            </div>
          )}

          {/* Body with scrollable content */}
          <div
            className={cn(
              "overflow-y-auto p-4 overscroll-contain flex-1",
              classNames?.body
            )}
            style={{
              maxHeight: title
                ? `calc(90vh - ${showMobileHandle ? "3rem" : "2rem"} - 3.5rem)`
                : `calc(90vh - ${showMobileHandle ? "3rem" : "2rem"})`,
              WebkitOverflowScrolling: "touch", // For smoother scrolling on iOS
            }}
          >
            {children}
          </div>
        </VaulDrawer.Content>
      </VaulDrawer.Portal>
    </VaulDrawer.Root>
  )
}
