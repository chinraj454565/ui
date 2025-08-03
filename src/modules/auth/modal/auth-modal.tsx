import ResponsiveModal from "@/modules/common/components/responsive-modal"
import { CloseButton } from "@mantine/core"
import { useQueryState } from "nuqs"
import { useEffect, useMemo, type FC } from "react"
import EmailForgotPasswordTemplate from "../forgot-password/templates/email-forgot-password"
import EmailSignInTemplate from "../sign-in/templates/email"
import PhoneSignInTemplate from "../sign-in/templates/phone"
import PhoneOtpTemplate from "../sign-in/templates/phone-otp"
import EmailSignUpTemplate from "../sign-up/templates/email"
import { AuthModalView, useAuthModalStore } from "../store"
import { useSession } from "../queries/use-session"

interface AuthModalProps {}

const AuthModal: FC<AuthModalProps> = () => {
  const [view, setView] = useQueryState("view")
  const { isAuthenticated, isLoading } = useSession()
  const { isModalOpened, currentView, setIsModalOpened, setCurrentView } =
    useAuthModalStore()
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

  useEffect(() => {
    if (view && !isAuthenticated && !isLoading) {
      setCurrentView(view as AuthModalView)
    }
  }, [view, setCurrentView, isAuthenticated, isLoading])

  return (
    <ResponsiveModal
      opened={isModalOpened}
      withCloseButton={false}
      onClose={() => setIsModalOpened(false)}
      classNames={{
        content: "rounded-t-3xl md:rounded-3xl ![--paper-radius:0px]",
      }}
    >
      <div>{currentTemplate}</div>
      <CloseButton
        onClick={() => setIsModalOpened(false)}
        className='absolute top-5 right-5'
      />
    </ResponsiveModal>
  )
}

export default AuthModal
