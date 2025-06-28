"use client"

import { Card, Text } from "@mantine/core"
import type { FC } from "react"
import SkinAnalysisHistoryTable from "../tables/skin-analysis-history/table"
import useSkinAnalysis from "../queries/use-skinAnalysis"

interface SkinAnalysisHistoryTemplateProps {}

const SkinAnalysisHistoryTemplate: FC<
  SkinAnalysisHistoryTemplateProps
> = () => {
  return (
    <div>
      <SkinAnalysisHistoryTable />
    </div>
  )
}

export default SkinAnalysisHistoryTemplate
