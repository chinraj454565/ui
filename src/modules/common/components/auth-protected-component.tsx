"use client"
import { useSession } from "@/modules/auth/queries/use-session"
import { useAuthModalStore } from "@/modules/auth/store"
import type { FC } from "react"

interface AuthProtectedComponentProps {
  children: React.ReactNode
}

const AuthProtectedComponent: FC<AuthProtectedComponentProps> = ({
  children,
}) => {
  const { isAuthenticated } = useSession()
  const { setCurrentView } = useAuthModalStore()
  if (!isAuthenticated) {
    setCurrentView("sign-in-email")
    return null
  }
  return <div>{children}</div>
}

export default AuthProtectedComponent
