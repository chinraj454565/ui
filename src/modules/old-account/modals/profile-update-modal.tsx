import ResponsiveModal from "@/modules/common/components/responsive-modal"
import type { FC } from "react"
import ProfileForm from "../forms/profile/form"

interface ProfileUpdateModalProps {
  open: boolean
  onClose: () => void
}

const ProfileUpdateModal: FC<ProfileUpdateModalProps> = ({ open, onClose }) => {
  return (
    <ResponsiveModal opened={open} onClose={onClose} title='Update Profile'>
      <ProfileForm onSuccess={onClose} />
    </ResponsiveModal>
  )
}

export default ProfileUpdateModal
