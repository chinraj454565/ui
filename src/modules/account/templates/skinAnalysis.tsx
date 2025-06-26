"use client"

import { Card, Text } from "@mantine/core"
import type { FC } from "react"
import SkinAnalysisHistoryTable from "../tables/skin-analysis-history/table"
import useSkinAnalysis from "../queries/use-skinAnalysis"

interface SkinAnalysisHistoryTemplateProps {}

const SkinAnalysisHistoryTemplate: FC<
  SkinAnalysisHistoryTemplateProps
> = ({}) => {
  const { data } = useSkinAnalysis({})

  return (
    <div>
      <Card withBorder shadow='sm' my='sm'>
        <Text fw={500}>Total Skin Analysis Sessions</Text>
        <Text className='text-2xl font-medium'>
          {data?.data?.meta?.total || 0}
        </Text>
      </Card>
      <SkinAnalysisHistoryTable />
    </div>
  )
}

export default SkinAnalysisHistoryTemplate
