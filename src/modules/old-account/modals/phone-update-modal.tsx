import ResponsiveModal from "@/modules/common/components/responsive-modal"
import type { FC } from "react"
import PhoneForm from "../forms/phone/form"

interface PhoneUpdateModalProps {
  open: boolean
  onClose: () => void
}

const PhoneUpdateModal: FC<PhoneUpdateModalProps> = ({ open, onClose }) => {
  return (
    <ResponsiveModal
      opened={open}
      onClose={onClose}
      title='Update Phone Number'
    >
      <PhoneForm onSuccess={onClose} />
    </ResponsiveModal>
  )
}

export default PhoneUpdateModal
