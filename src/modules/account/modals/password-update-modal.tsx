import { Modal } from "@mantine/core"
import type { FC } from "react"
import PasswordForm from "../forms/password/form"

interface PasswordUpdateModalProps {
  opened: boolean
  onClose: () => void
}

const PasswordUpdateModal: FC<PasswordUpdateModalProps> = ({
  opened,
  onClose,
}) => {
  return (
    <Modal opened={opened} onClose={onClose} title='Update Password'>
      <PasswordForm onSuccess={onClose} />
    </Modal>
  )
}

export default PasswordUpdateModal
