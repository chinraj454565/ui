"use client"

import type { FC, ReactNode } from "react"
import { useSession } from "../queries/use-session"

interface SignedOutProps {
  children: ReactNode
}

const SignedOut: FC<SignedOutProps> = ({ children }) => {
  const { isAuthenticated, isLoading } = useSession()
  return <>{!isAuthenticated && !isLoading ? children : null}</>
}

export default SignedOut
