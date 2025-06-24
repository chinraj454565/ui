"use client"

import { kyApi } from "@/api/ky-api"
import { ScriptPosition } from "@/modules/types/website-script"
import type { FC } from "react"
import { useEffect, useState } from "react"

interface GlobalScriptManagerProps {
  position?: ScriptPosition
}

const GlobalScriptManager: FC<GlobalScriptManagerProps> = ({
  position = ScriptPosition.BODY_END,
}) => {
  const [scripts, setScripts] = useState<string>("")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchScripts = async () => {
      try {
        setLoading(true)
        const response = await kyApi.websiteScript.byPosition(position)
        if (response.success && response.data) {
          // Combine all scripts into a single HTML string
          const combinedScripts = response.data
            .map((script) => script.content)
            .join("\n")
          setScripts(combinedScripts)
        }
      } catch (error) {
        console.error(
          `Failed to fetch scripts for position ${position}:`,
          error
        )
      } finally {
        setLoading(false)
      }
    }

    fetchScripts()
  }, [position])

  if (loading || !scripts) {
    return null
  }

  return <div dangerouslySetInnerHTML={{ __html: scripts }} />
}

export default GlobalScriptManager
