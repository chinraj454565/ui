import { Modal } from "@mantine/core"
import type { FC } from "react"
import EmailForm from "../forms/email/form"
import PhoneForm from "../forms/phone/form"

interface PhoneUpdateModalProps {
  open: boolean
  onClose: () => void
}

const PhoneUpdateModal: FC<PhoneUpdateModalProps> = ({ open, onClose }) => {
  return (
    <Modal opened={open} onClose={onClose} title='Update Phone Number'>
      <PhoneForm onSuccess={onClose} />
    </Modal>
  )
}

export default PhoneUpdateModal
