import { Anchor, Button, Modal } from "@mantine/core"
import type { FC } from "react"

interface FreeReturnsModalProps {
  opened: boolean
  onClose: () => void
}

const FreeReturnsModal: FC<FreeReturnsModalProps> = ({ opened, onClose }) => {
  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title='Free Returns'
      classNames={{
        header: "border-b",
        title: "text-center font-bold",
      }}
    >
      <h2 className='font-bold text-sm my-3'>Return Products for FREE</h2>
      <p className='text-sm'>
        {" "}
        New or gently used products can be returned in person to any BeautyBarn
        store or by mail with our pre-paid return shipping label. No return
        shipping or handling fees apply. Buy Online, Pick Up In Store, Instacart
        and Same-Day Delivery orders can only be returned in store. Gift cards
        and intimate devices are not eligible for returns.{" "}
        <Anchor>Learn more</Anchor>
      </p>

      <Button onClick={onClose} color='primary' className='mt-6' radius='xl'>
        Got it
      </Button>
    </Modal>
  )
}

export default FreeReturnsModal
