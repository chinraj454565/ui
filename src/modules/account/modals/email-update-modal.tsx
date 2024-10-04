import { Modal } from "@mantine/core"
import type { FC } from "react"
import EmailForm from "../forms/email/form"

interface EmailUpdateModalProps {
  open: boolean
  onClose: () => void
}

const EmailUpdateModal: FC<EmailUpdateModalProps> = ({ open, onClose }) => {
  return (
    <Modal opened={open} onClose={onClose} title='Update Email'>
      <EmailForm onSuccess={onClose} />
    </Modal>
  )
}

export default EmailUpdateModal
