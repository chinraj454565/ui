"use client"
import AuthModal from "@/modules/auth/modal/auth-modal"
import BackToTop from "@/modules/core/components/back-to-top"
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
    <MantineProvider
      theme={{
        colors: {
          primary: [
            "#F9E1EB",
            "#F2BFD4",
            "#ECA1BF",
            "#E67FA8",
            "#E06294",
            "#D9407D",
            "#AE235B",
            "#77183E",
            "#3C0C1F",
            "#1E060F",
          ],
        },
        components: {
          Button: {
            defaultProps: {
              radius: "xl",
            },
          },
        },
        primaryColor: "primary",
      }}
    >
      <MedusaProvider
        queryClientProviderProps={{
          client: queryClient,
        }}
        baseUrl={process.env.NEXT_PUBLIC_MEDUSA_BACKEND_URL as string}
        publishableApiKey={
          process.env.NEXT_PUBLIC_MEDUSA_PUBLISHABLE_API_KEY as string
        }
      >
        <Suspense>
          {children}
          <AuthModal />
          <BackToTop />
        </Suspense>
      </MedusaProvider>
    </MantineProvider>
  )
}

export default BaseProvider
