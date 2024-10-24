import useSetting from "@/modules/store-settings/queries/use-settings"
import { GoogleTagManager } from "@next/third-parties/google"
import type { FC } from "react"

interface GoogleTagManagerScriptProps {}

const GoogleTagManagerScript: FC<GoogleTagManagerScriptProps> = ({}) => {
  const { data: enableData } = useSetting({
    key: "google_tag_manager_enable",
  })
  const { data: tagManagerCodeData } = useSetting({
    key: "google_tag_manager_code",
  })
  const gtmId = tagManagerCodeData?.data?.data?.value

  return (
    <div>
      {enableData?.data?.data?.value === "true" && gtmId && (
        <GoogleTagManager gtmId={gtmId as string} />
      )}
    </div>
  )
}

export default GoogleTagManagerScript
