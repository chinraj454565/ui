import useSetting from "@/modules/store-settings/queries/use-settings"
import { GoogleTagManager } from "@next/third-parties/google"
import type { FC } from "react"

interface GlobalScriptManagerProps {}

const GlobalScriptManager: FC<GlobalScriptManagerProps> = ({}) => {
  const { data: globalScriptsData } = useSetting({
    key: "global_scripts",
  })
  const globalScripts = globalScriptsData?.data?.data?.value

  return (
    <div>
      {globalScripts && (
        <div dangerouslySetInnerHTML={{ __html: globalScripts }} />
      )}
    </div>
  )
}

export default GlobalScriptManager
