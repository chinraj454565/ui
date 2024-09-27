"use client"

import { ICustomer } from "@/modules/types/customer"
import { Loader } from "@mantine/core"
import type { FC, ReactElement } from "react"
import { useSession } from "../queries/use-session"

interface SignedInProps {
  children:
    | React.ReactNode
    | (({ customer }: { customer: ICustomer }) => ReactElement)
}

const SignedIn: FC<SignedInProps> = ({ children }) => {
  const { customer, isAuthenticated, isLoading } = useSession()

  if (!isAuthenticated) return null

  if (isLoading)
    return (
      <div className='flex items-center justify-center h-screen'>
        <Loader size='lg' />
      </div>
    )

  if (typeof children === "function") {
    return <>{children({ customer: customer as ICustomer })}</>
  }

  return <>{children}</>
}

export default SignedIn
