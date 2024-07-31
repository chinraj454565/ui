"use client"
import { MantineProvider } from "@mantine/core"
import { QueryClient } from "@tanstack/react-query"
import { MedusaProvider } from "medusa-react"
import { Suspense, type FC, type ReactNode } from "react"

interface BaseProviderProps {
  children: ReactNode
}

const queryClient = new QueryClient({})

const BaseProvider: FC<BaseProviderProps> = ({ children }) => {
  return (
    <MantineProvider>
      <MedusaProvider
        queryClientProviderProps={{
          client: queryClient,
        }}
        baseUrl={process.env.NEXT_PUBLIC_MEDUSA_BACKEND_URL as string}
        publishableApiKey={
          process.env.NEXT_PUBLIC_MEDUSA_PUBLISHABLE_API_KEY as string
        }
      >
        <Suspense>{children}</Suspense>
      </MedusaProvider>
    </MantineProvider>
  )
}

export default BaseProvider
