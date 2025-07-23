import { useSession } from "@/modules/auth/queries/use-session"
import { Anchor } from "@mantine/core"
import { useDisclosure } from "@mantine/hooks"
import type { FC } from "react"
import PhoneUpdateModal from "../modals/phone-update-modal"

interface PhoneUpdateProps {}

const PhoneUpdate: FC<PhoneUpdateProps> = ({}) => {
  const { customer } = useSession()
  const [editOpen, { open, close }] = useDisclosure(false)
  return (
    <tr>
      <td className='text-sm font-medium'>Phone</td>
      <td className='text-sm max-w-[100px] whitespace-break-spaces text-wrap md:max-w-full w-full'>
        {customer?.phone || "N/A"}
      </td>
      <td>
        <Anchor onClick={open} size='sm'>
          Edit
        </Anchor>

        <PhoneUpdateModal open={editOpen} onClose={close} />
      </td>
    </tr>
  )
}

export default PhoneUpdate
