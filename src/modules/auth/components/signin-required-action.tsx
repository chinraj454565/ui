import React, { FC } from "react"
import { useSession } from "../queries/use-session"
import { useAuthModalStore } from "../store"

interface SignInRequiredActionProps {
  children: React.ReactElement<{
    onClick?: React.MouseEventHandler
    onClickCapture?: React.MouseEventHandler
  }>
}

const SignInRequiredAction: FC<SignInRequiredActionProps> = ({ children }) => {
  const { setCurrentView } = useAuthModalStore()
  const { isAuthenticated } = useSession()

  const handleInteraction = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!isAuthenticated) {
      event.preventDefault()
      event.stopPropagation()
      setCurrentView("sign-in-email")
    }
  }

  return React.cloneElement(children, {
    onClick: handleInteraction,
    onClickCapture: handleInteraction,
  })
}

export default SignInRequiredAction
