import { Modal } from "@mantine/core"
import type { FC } from "react"
import ProfileForm from "../forms/profile/form"

interface ProfileUpdateModalProps {
  open: boolean
  onClose: () => void
}

const ProfileUpdateModal: FC<ProfileUpdateModalProps> = ({ open, onClose }) => {
  return (
    <Modal opened={open} onClose={onClose} title='Update Profile'>
      <ProfileForm onSuccess={onClose} />
    </Modal>
  )
}

export default ProfileUpdateModal
