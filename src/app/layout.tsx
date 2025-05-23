import BaseProvider from "@/providers/base-provider"
import { CSPostHogProvider } from "@/providers/posthog-provider"
import "@mantine/core/styles.css"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import Script from "next/script"
import "react-toastify/ReactToastify.css"
import "swiper/css"
import "swiper/css/navigation"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: {
    template: "%s | beauty barn",
    default: "beauty barn",
  },
  description: "Official website of beauty barn",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang='en'>
      <body className={inter.className}>
        <CSPostHogProvider>
          <BaseProvider>{children}</BaseProvider>

          <Script
            id='analytics'
            strategy='afterInteractive'
            src='/analytics.js'
          ></Script>

          <Script
            type='text/javascript'
            async
            src={`https://static.klaviyo.com/onsite/js/${process.env.NEXT_PUBLIC_KLAVIYO_API_KEY}/klaviyo.js`}
          ></Script>
        </CSPostHogProvider>
      </body>
    </html>
  )
}
