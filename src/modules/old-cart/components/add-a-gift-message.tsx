import IconGift from "@/components/icons/icon-gift"
import { Card } from "@mantine/core"
import type { FC } from "react"
import { IoChevronDown } from "react-icons/io5"

interface AddAGiftMessageProps {}

const AddAGiftMessage: FC<AddAGiftMessageProps> = () => {
  return (
    <Card component={"button"} shadow='xl' className='shadow-card w-full '>
      <div className='flex items-center gap-2'>
        <IconGift />
        <p className='font-bold text-sm'>Add a gift message</p>
        <IoChevronDown className='-rotate-90' />
      </div>
    </Card>
  )
}

export default AddAGiftMessage
