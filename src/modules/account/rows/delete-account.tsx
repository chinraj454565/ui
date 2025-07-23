import { Anchor } from "@mantine/core"
import { useDisclosure } from "@mantine/hooks"
import type { FC } from "react"
import DeleteAccountModal from "../modals/delete-account-modal"

interface DeleteAccountProps {}

const DeleteAccount: FC<DeleteAccountProps> = () => {
  const [modalOpen, { open, close }] = useDisclosure(false)

  return (
    <tr>
      <td className='text-sm font-medium pt-6'>Account Deletion</td>
      <td className='text-sm max-w-[100px] whitespace-break-spaces text-wrap md:max-w-full w-full'>
        Your account is currently active
      </td>
      <td>
        <Anchor onClick={open} size='sm' c='red'>
          Delete Account
        </Anchor>
        <DeleteAccountModal open={modalOpen} onClose={close} />
      </td>
    </tr>
  )
}

export default DeleteAccount
