"use client"
import SignedIn from "@/modules/auth/components/signed-in"
import AuthModal from "@/modules/auth/modal/auth-modal"
import VerificationHeader from "@/modules/common/components/verification-header"
import Toaster from "@/modules/core/components/toaster"
import { MantineProvider } from "@mantine/core"
import { ModalsProvider } from "@mantine/modals"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { ReactQueryDevtools } from "@tanstack/react-query-devtools"
import { AppProgressBar as ProgressBar } from "next-nprogress-bar"
import { Suspense, type FC, type ReactNode } from "react"
import LoaderProvider from "./loader-provider"

interface BaseProviderProps {
  children: ReactNode
}

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      refetchOnMount: false,
      refetchIntervalInBackground: false,
      refetchInterval: false,
      refetchOnReconnect: false,
      retry: false,
      retryOnMount: false,
      retryDelay: 0,
    },
  },
})

const BaseProvider: FC<BaseProviderProps> = ({ children }) => {
  return (
    <MantineProvider
      forceColorScheme='light'
      theme={{
        colors: {
          primary: [
            "#f4e6e7",
            "#e3bec1",
            "#d2969a",
            "#c16e74",
            "#b0464d",
            "#962e3c",
            "#78252f",
            "#5a1b23",
            "#3c1217",
            "#1e090b",
          ],
        },
        components: {
          Button: {
            defaultProps: {
              radius: "xl",
            },
          },
          Modal: {
            defaultProps: {
              zIndex: 5000,
            },
          },
        },
        primaryColor: "primary",
      }}
    >
      <div className='relative'>
        <ModalsProvider
          modalProps={{
            zIndex: 5000,
          }}
        >
          <ProgressBar color='#D9407D' />
          <QueryClientProvider client={queryClient}>
            <LoaderProvider />
            <Suspense>
              <SignedIn loader={<></>}>
                <VerificationHeader />
              </SignedIn>
              {children}
              <AuthModal />
              <Toaster />
            </Suspense>
            <ReactQueryDevtools />
          </QueryClientProvider>
        </ModalsProvider>
      </div>

      {/* <Script
        src='https://challenges.cloudflare.com/turnstile/v0/api.js?onload=onloadTurnstileCallback'
        strategy='afterInteractive'
      /> */}
    </MantineProvider>
  )
}

export default BaseProvider
