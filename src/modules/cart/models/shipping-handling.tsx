"use client"

import ResponsiveModal from "@/modules/common/components/responsive-modal"
import ShadowDOMComponent from "@/modules/common/components/shadow-component"
import { usePageByHandle } from "@/modules/common/queries/use-handle-page"
import { Stack } from "@mantine/core"
import type { FC } from "react"

interface ShippingHandlingProps {
  opened: boolean
  onClose: () => void
}

const ShippingHandling: FC<ShippingHandlingProps> = ({ opened, onClose }) => {
  const { data, isLoading, isError } = usePageByHandle("shipping-handling")

  const htmlContent = data?.data?.content ?? ""

  return (
    <ResponsiveModal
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
    </ResponsiveModal>
  )
}

export default ShippingHandling
