import ResponsiveModal from "@/modules/common/components/responsive-modal"
import ShadowDOMComponent from "@/modules/common/components/shadow-component"
import { usePageByHandle } from "@/modules/common/queries/use-handle-page"
import { Button, Stack } from "@mantine/core"
import type { FC } from "react"

interface FreeReturnsModalProps {
  opened: boolean
  onClose: () => void
}

const FreeReturnsModal: FC<FreeReturnsModalProps> = ({ opened, onClose }) => {
  const { data, isLoading, isError } = usePageByHandle("return-policy")

  const htmlContent = data?.data?.content ?? ""
  return (
    <ResponsiveModal
      opened={opened}
      onClose={onClose}
      title='Free Returns'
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

      <Button onClick={onClose} color='primary' className='mt-6' radius='xl'>
        Got it
      </Button>
    </ResponsiveModal>
  )
}

export default FreeReturnsModal
