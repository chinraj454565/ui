import ResponsiveModal from "@/modules/common/components/responsive-modal"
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
    <ResponsiveModal opened={opened} onClose={onClose} title='Update Password'>
      <PasswordForm onSuccess={onClose} />
    </ResponsiveModal>
  )
}

export default PasswordUpdateModal
