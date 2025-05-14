"use client"

import { Anchor, Modal, Stack } from "@mantine/core"
import type { FC } from "react"
import { usePageByHandle } from "@/modules/common/queries/use-handle-page"
import ShadowDOMComponent from "@/modules/common/components/shadow-component"

interface ShippingHandlingProps {
  opened: boolean
  onClose: () => void
}

const ShippingHandling: FC<ShippingHandlingProps> = ({ opened, onClose }) => {
  const { data, isLoading, isError } = usePageByHandle("shipping-handling") // Adjust the handle string as needed

  const htmlContent = data?.data?.content ?? ""

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title='Shipping and Handling'
      size='xl'
      classNames={{
        header: "border-b",
        title: "text-center font-bold",
      }}
    >
      <Stack gap='md' className='p-sm py-3'>
        {isLoading && <p>Loading...</p>}
        {isError && <p>Error loading content. Please try again later.</p>}
        {!isLoading && !isError && htmlContent && (
          <ShadowDOMComponent htmlContent={htmlContent} />
        )}
      </Stack>
    </Modal>
  )
}

export default ShippingHandling
