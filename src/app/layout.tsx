import { kyApi } from "@/api/ky-api";
import { api } from "@/api";
import { ScriptPosition } from "@/modules/types/website-script";
import BaseProvider from "@/providers/base-provider";
import { CSPostHogProvider } from "@/providers/posthog-provider";
import "@mantine/core/styles.css";
import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";

import "react-toastify/ReactToastify.css";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./globals.css";
import { StoreSettingProvider } from "@/providers/store-setting-provider";
import { getAsset } from "@/libs/util";
import { DM_Sans } from "next/font/google";
import {
  parseScriptContent,
  renderMetaTags,
  renderLinkTags,
  renderScriptTags,
  renderStyleTags,
  renderOtherContent,
} from "@/lib/script-renderer";
import { FacebookPixelProvider } from "@/providers/facebook-pixel-provider";

// const inter = Inter({ subsets: ["latin"] })
const dmSans = DM_Sans({ subsets: ["latin"] });

export const generateMetadata = async (): Promise<Metadata> => {
  const storeSettings = await kyApi.storeSetting.storeSettings();
  const title =
    storeSettings.data?.find((setting) => setting.key === "metaTitle")?.value ||
    storeSettings.data?.find((setting) => setting.key === "title")?.value ||
    "";
  const description =
    storeSettings.data?.find((setting) => setting.key === "metaDescription")
      ?.value ||
    storeSettings.data?.find((setting) => setting.key === "description")
      ?.value ||
    "";
  const ogImage =
    storeSettings.data?.find((setting) => setting.key === "ogImage")?.value ||
    "";

  return {
    title: {
      template: "%s | " + title,
      default: title as string,
    },
    description: description as string,
    openGraph: {
      url: process.env.NEXT_PUBLIC_APP_URL,
      title: title as string,
      description: description as string,
      type: "website",
      images: [getAsset(ogImage as string)],
    },
  };
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const headScripts = await kyApi.websiteScript.byPosition(ScriptPosition.HEAD);
  const bodyStartScripts = await kyApi.websiteScript.byPosition(
    ScriptPosition.BODY_START
  );
  const bodyEndScripts = await kyApi.websiteScript.byPosition(
    ScriptPosition.BODY_END
  );

  const storeSettings = await kyApi.storeSetting.storeSettings();

  // Fetch Facebook settings using ISR
  let facebookSettings = null;
  try {
    facebookSettings = await api.facebook.getPixelSettings();
  } catch (error) {
    console.error("Failed to fetch Facebook settings:", error);
  }

  // Get Klaviyo public key for script injection
  const klaviyoPublicKey = storeSettings.data?.find(
    (setting) => setting.key === "klaviyo_public_key"
  )?.value as {
    publickey: string;
  };

  // Parse all head scripts content
  const headElements =
    headScripts.data?.flatMap((script) => parseScriptContent(script.content)) ||
    [];

  // Parse body start scripts content
  const bodyStartElements =
    bodyStartScripts.data?.flatMap((script) =>
      parseScriptContent(script.content)
    ) || [];

  // Parse body end scripts content
  const bodyEndElements =
    bodyEndScripts.data?.flatMap((script) =>
      parseScriptContent(script.content)
    ) || [];

  return (
    <html lang="en">
      <head>
        {/* Render meta tags from head scripts */}
        {renderMetaTags(headElements, "head")}

        {/* Render link tags from head scripts */}
        {renderLinkTags(headElements, "head")}

        {/* Render style tags from head scripts */}
        {renderStyleTags(headElements, "head")}

        {/* Render script tags from head scripts */}
        {renderScriptTags(headElements, "head")}
      </head>

      <body className={dmSans.className}>
        {/* Render body start scripts - only non-head elements */}
        {renderOtherContent(bodyStartElements, "body-start")}
        {renderScriptTags(bodyStartElements, "body-start")}
        {renderStyleTags(bodyStartElements, "body-start")}

        <CSPostHogProvider>
          <BaseProvider>
            <StoreSettingProvider settingsResponse={storeSettings.data || []}>
              <FacebookPixelProvider
                settings={facebookSettings}
                apiEndpoint={process.env.NEXT_PUBLIC_API_URL || ""}
              >
                {children}
              </FacebookPixelProvider>
            </StoreSettingProvider>
          </BaseProvider>
        </CSPostHogProvider>
        <Script
          id="analytics"
          strategy="afterInteractive"
          src="/analytics.js"
        ></Script>

        {/* Klaviyo Script - Conditionally loaded based on public key */}
        {klaviyoPublicKey && (
          <>
            <Script
              id="klaviyo-script"
              type="text/javascript"
              async
              src={`/klaviyo/js/${klaviyoPublicKey.publickey}`}
              strategy="afterInteractive"
            />
            <Script id="load-klaviyo-script" src="/js/load-klaviyo.js" />
          </>
        )}

        {/* Render body end scripts */}
        {renderOtherContent(bodyEndElements, "body-end")}
        {renderScriptTags(bodyEndElements, "body-end")}
        {renderStyleTags(bodyEndElements, "body-end")}
      </body>
    </html>
  );
}
