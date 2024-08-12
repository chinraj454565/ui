import { Button } from "@mantine/core"
import type { FC } from "react"
import { IoShareOutline } from "react-icons/io5"

interface ShareButtonProps {}

const ShareButton: FC<ShareButtonProps> = () => {
  return (
    <>
      <Button
        variant='subtle'
        color='primary'
        leftSection={<IoShareOutline size={20} />}
      >
        Share
      </Button>
    </>
  )
}

export default ShareButton
