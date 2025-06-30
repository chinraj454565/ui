import { kyApi } from "@/api/ky-api"
import { ScriptPosition } from "@/modules/types/website-script"
import BaseProvider from "@/providers/base-provider"
import { CSPostHogProvider } from "@/providers/posthog-provider"
import "@mantine/core/styles.css"
import type { Metadata, Viewport } from "next"
import { Inter } from "next/font/google"
import Script from "next/script"
import { Fragment } from "react"
import "react-toastify/ReactToastify.css"
import "swiper/css"
import "swiper/css/navigation"
import "./globals.css"
import { StoreSettingProvider } from "@/providers/store-setting-provider"

const inter = Inter({ subsets: ["latin"] })

export const generateMetadata = async () => {
  const storeSettings = await kyApi.storeSetting.storeSettings()
  const title = storeSettings.data?.find(
    (setting) => setting.key === "title"
  )?.value
  const description = storeSettings.data?.find(
    (setting) => setting.key === "description"
  )?.value
  return {
    title: {
      template: "%s | " + title,
      default: title,
    },
    description: description,
  }
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const headScripts = await kyApi.websiteScript.byPosition(ScriptPosition.HEAD)
  const bodyStartScripts = await kyApi.websiteScript.byPosition(
    ScriptPosition.BODY_START
  )
  const bodyEndScripts = await kyApi.websiteScript.byPosition(
    ScriptPosition.BODY_END
  )

  const storeSettings = await kyApi.storeSetting.storeSettings()

  console.log("headScripts", headScripts)
  console.log("bodyStartScripts", bodyStartScripts)
  console.log("bodyEndScripts", bodyEndScripts)

  return (
    <html lang='en'>
      <head>
        {headScripts.data?.map((script) => {
          return (
            <Fragment key={script.id}>
              <div
                id={script.id}
                dangerouslySetInnerHTML={{ __html: script.content }}
              ></div>
            </Fragment>
          )
        })}
      </head>
      <body className={inter.className}>
        {bodyStartScripts.data?.map((script) => {
          return (
            <Fragment key={script.id}>
              <div
                id={script.id}
                dangerouslySetInnerHTML={{ __html: script.content }}
              ></div>
            </Fragment>
          )
        })}
        <CSPostHogProvider>
          <BaseProvider>
            <StoreSettingProvider settingsResponse={storeSettings.data || []}>
              {children}
            </StoreSettingProvider>
          </BaseProvider>

          <Script
            id='analytics'
            strategy='afterInteractive'
            src='/analytics.js'
          ></Script>

          {/* <Script
            type='text/javascript'
            async
            src={`https://static.klaviyo.com/onsite/js/${process.env.NEXT_PUBLIC_KLAVIYO_API_KEY}/klaviyo.js`}
          ></Script> */}
        </CSPostHogProvider>

        {bodyEndScripts.data?.map((script) => {
          return (
            <Fragment key={script.id}>
              <div
                id={script.id}
                dangerouslySetInnerHTML={{ __html: script.content }}
              ></div>
            </Fragment>
          )
        })}
      </body>
    </html>
  )
}
