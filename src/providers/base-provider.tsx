"use client";
import SignedIn from "@/modules/auth/components/signed-in";
import AuthModal from "@/modules/auth/modal/auth-modal";
import VerificationHeader from "@/modules/common/components/verification-header";
import Toaster from "@/modules/core/components/toaster";
import { MantineProvider } from "@mantine/core";
import { ModalsProvider } from "@mantine/modals";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { AppProgressBar as ProgressBar } from "next-nprogress-bar";
import { Suspense, useEffect, type FC, type ReactNode } from "react";
import { IdentifyCustomer } from "@/modules/klaviyo/components/identify-customer";
import { setSessionInvalidator } from "@/api/fetcher";
import { IdentifyUmamiUser } from "@/modules/umami/components/identify-umami-user";

interface BaseProviderProps {
  children: ReactNode;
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
});

const BaseProvider: FC<BaseProviderProps> = ({ children }) => {
  // Set up session invalidator for token refresh
  useEffect(() => {
    setSessionInvalidator(() => {
      queryClient.invalidateQueries({ queryKey: ["session"] });
    });
  }, []);

  return (
    <MantineProvider
      forceColorScheme="light"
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
          Modal: {
            defaultProps: {
              zIndex: 5000,
            },
          },
          TextInput: {
            styles: {
              label: { color: "#AEAEAE", marginBottom: 6 },
            },
          },
          PasswordInput: {
            styles: {
              label: { color: "#AEAEAE", marginBottom: 6 },
            },
          },
          Textarea: {
            styles: {
              label: { color: "#AEAEAE", marginBottom: 6 },
            },
          },
          Select: {
            styles: {
              label: { color: "#AEAEAE", marginBottom: 6 },
            },
          },
          Button: {
            defaultProps: {
              radius: "md",
            },
          },
        },
        primaryColor: "primary",
      }}
    >
      <div className="relative">
        <ModalsProvider
          modalProps={{
            zIndex: 5000,
          }}
        >
          <QueryClientProvider client={queryClient}>
            <Suspense>
              <ProgressBar color="#D9407D" />
              <SignedIn loader={<></>}>
                <VerificationHeader />
              </SignedIn>
              {children}
              <AuthModal />
              <Toaster />
              <IdentifyCustomer />
              <IdentifyUmamiUser />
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
  );
};

export default BaseProvider;
