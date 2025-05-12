import { Anchor, Text } from "@mantine/core"
import { modals } from "@mantine/modals"
import { useDisclosure } from "@mantine/hooks"
import type { FC } from "react"
import { useDeleteAccount } from "@/modules/auth/mutations/use-delete-account"
import DeleteAccountModal from "../modals/delete-account-modal"

interface DeleteAccountProps {}

const DeleteAccount: FC<DeleteAccountProps> = () => {
  const [modalOpen, { open, close }] = useDisclosure(false)
  const deleteAccountMutation = useDeleteAccount()

  const handleDeleteConfirmation = () => {
    modals.openConfirmModal({
      title: "Delete Account",
      children: (
        <Text>
          Are you absolutely sure you want to delete your account? This action cannot be undone.
        </Text>
      ),
      labels: { confirm: "Delete Account", cancel: "Cancel" },
      confirmProps: { color: "red" },
      onConfirm: () => {
        deleteAccountMutation.mutate()
      },
    })
  }

  return (
    <tr>
      <td className="text-sm font-medium">Account Deletion</td>
      <td className="text-sm max-w-[100px] whitespace-break-spaces text-wrap md:max-w-full w-full">
        Your account is currently active
      </td>
      <td>
        <Anchor onClick={open} size="sm" color="red">
          Delete Account
        </Anchor>
        <DeleteAccountModal open={modalOpen} onClose={close} onConfirm={handleDeleteConfirmation} />
      </td>
    </tr>
  )
}

export default DeleteAccount
