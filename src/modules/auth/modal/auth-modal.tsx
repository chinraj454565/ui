import { CloseButton, Modal } from "@mantine/core"
import { useMemo, type FC } from "react"
import EmailForgotPasswordTemplate from "../forgot-password/templates/email-forgot-password"
import EmailSignInTemplate from "../sign-in/templates/email"
import PhoneSignInTemplate from "../sign-in/templates/phone"
import PhoneOtpTemplate from "../sign-in/templates/phone-otp"
import EmailSignUpTemplate from "../sign-up/templates/email"
import { useAuthModalStore } from "../store"

interface AuthModalProps {}

const AuthModal: FC<AuthModalProps> = () => {
  const { isModalOpened, currentView, setIsModalOpened } = useAuthModalStore()
  const currentTemplate = useMemo(() => {
    switch (currentView) {
      case "sign-in-email":
        return <EmailSignInTemplate />
      case "sign-in-phone":
        return <PhoneSignInTemplate />
      case "sign-in-otp":
        return <PhoneOtpTemplate />
      case "sign-up-email":
        return <EmailSignUpTemplate />
      case "forgot-password-email":
        return <EmailForgotPasswordTemplate />
      default:
        return null
    }
  }, [currentView])
  return (
    <Modal
      opened={isModalOpened}
      withCloseButton={false}
      size='lg'
      onClose={() => setIsModalOpened(false)}
    >
      <div>{currentTemplate}</div>
      <CloseButton
        onClick={() => setIsModalOpened(false)}
        className='absolute top-5 right-5'
      />
    </Modal>
  )
}

export default AuthModal
