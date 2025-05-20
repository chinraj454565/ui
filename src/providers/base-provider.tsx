"use client"
import SignedIn from "@/modules/auth/components/signed-in"
import AuthModal from "@/modules/auth/modal/auth-modal"
import { CartProvider } from "@/modules/cart/providers/CartProvider"
import { CheckoutProvider } from "@/modules/checkout/providers/checkout-provider"
import GoogleTagManagerScript from "@/modules/common/components/google-tag-manager-script"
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
          <QueryClientProvider client={queryClient}>
            <LoaderProvider />
            <Suspense>
              <CartProvider>
                <CheckoutProvider>
                  <SignedIn loader={<></>}>
                    <VerificationHeader />
                  </SignedIn>
                  {children}
                  <AuthModal />

                  <ProgressBar color='#D9407D' />

                  <GoogleTagManagerScript />
                </CheckoutProvider>
                <Toaster />
              </CartProvider>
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
