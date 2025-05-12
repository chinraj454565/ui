import { Alert, Button, Modal, Stack, Text } from "@mantine/core"
import { addDays, format } from "date-fns"
import type { FC } from "react"
import { TbAlertCircle } from "react-icons/tb"

interface DeleteAccountModalProps {
  open: boolean
  onClose: () => void
  onConfirm: () => void
}

const DeleteAccountModal: FC<DeleteAccountModalProps> = ({
  open,
  onClose,
  onConfirm,
}) => {
  // Calculate the date 30 days from now for account permanent deletion
  const permanentDeletionDate = format(addDays(new Date(), 30), "MMMM d, yyyy")

  return (
    <Modal
      opened={open}
      onClose={onClose}
      title='Delete Your Account'
      size='lg'
    >
      <Stack gap='md'>
        <Alert
          icon={<TbAlertCircle size={16} />}
          title='Important Information'
          color='red'
        >
          Please read this information carefully before proceeding.
        </Alert>

        <Text>
          We&apos;re sorry to see you go. Before you proceed with deleting your
          account, please understand what will happen:
        </Text>

        <Stack gap='xs' ml='md'>
          <Text>• Your account will be deactivated immediately</Text>
          <Text>
            • You will lose access to your order history and saved information
          </Text>
          <Text>
            • Your personal information will be anonymized after 30 days
          </Text>
          <Text>
            • You can recover your account by logging in within 30 days
          </Text>
        </Stack>

        <Text fw={600}>
          Your account will be permanently anonymized on {permanentDeletionDate}{" "}
          if you don&apos;t recover it.
        </Text>

        <Text>
          To recover your account within the 30-day window, simply log in with
          your email/password or through Google or Apple authentication.
        </Text>

        <Stack gap='xs' mt='md'>
          <Button color='red' onClick={onConfirm}>
            Delete My Account
          </Button>
          <Button variant='outline' onClick={onClose}>
            Cancel
          </Button>
        </Stack>
      </Stack>
    </Modal>
  )
}

export default DeleteAccountModal
