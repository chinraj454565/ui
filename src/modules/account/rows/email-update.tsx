import { useSession } from "@/modules/auth/queries/use-session"
import { Anchor, Box } from "@mantine/core"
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
      <td className='text-sm  max-w-[100px] md:[overflow-wrap:normal] [overflow-wrap:anywhere] whitespace-break-spaces text-wrap md:max-w-full w-full'>
        <Box w={200}>
          <span>{customer?.email}</span>
        </Box>
      </td>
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
