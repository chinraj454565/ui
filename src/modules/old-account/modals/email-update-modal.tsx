import ResponsiveModal from "@/modules/common/components/responsive-modal"
import type { FC } from "react"
import EmailForm from "../forms/email/form"

interface EmailUpdateModalProps {
  open: boolean
  onClose: () => void
}

const EmailUpdateModal: FC<EmailUpdateModalProps> = ({ open, onClose }) => {
  return (
    <ResponsiveModal opened={open} onClose={onClose} title='Update Email'>
      <EmailForm onSuccess={onClose} />
    </ResponsiveModal>
  )
}

export default EmailUpdateModal
