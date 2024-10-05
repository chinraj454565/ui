import { useSession } from "@/modules/auth/queries/use-session"
import { Anchor } from "@mantine/core"
import { useDisclosure } from "@mantine/hooks"
import type { FC } from "react"
import EmailUpdateModal from "../modals/email-update-modal"

interface EmailUpdateProps {}

const EmailUpdate: FC<EmailUpdateProps> = ({}) => {
  const { customer } = useSession()
  const [editOpen, { open, close }] = useDisclosure(false)
  return (
    <tr>
      <td className='text-sm font-medium'>Email</td>
      <td className='text-sm'>{customer?.email}</td>
      <td>
        {customer?.provider === "local" && (
          <Anchor onClick={open} size='sm'>
            Edit
          </Anchor>
        )}
        <EmailUpdateModal open={editOpen} onClose={close} />
      </td>
    </tr>
  )
}

export default EmailUpdate
