"use client"

import { ICustomer } from "@/modules/types/customer"
import { Loader } from "@mantine/core"
import type { FC, ReactElement } from "react"
import { useSession } from "../queries/use-session"

interface SignedInProps {
  children:
    | React.ReactNode
    | (({ customer }: { customer: ICustomer }) => ReactElement)
  loader?: React.ReactNode
}

const SignedIn: FC<SignedInProps> = ({ children, loader }) => {
  const { customer, isAuthenticated, isLoading } = useSession()

  console.log(isAuthenticated, isLoading, customer)

  if (!isAuthenticated && !isLoading) return null

  if (isLoading)
    return (
      <div className='flex items-center justify-center'>
        {loader ?? <Loader size='lg' />}
      </div>
    )

  if (typeof children === "function") {
    return <>{children({ customer: customer as ICustomer })}</>
  } else {
    return <>{children}</>
  }
}

export default SignedIn
