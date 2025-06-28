import { Loader } from "@mantine/core"
import { useSkinAnalysisDetail } from "../queries/skinAnalysis-details"
import SkinAnalysisResult from "../modules/analysis-details"
import { mockData } from "../modules/mockData"

interface Props {
  id: string
}

export default function SkinAnalysisResultPageTemplate({ id }: Props) {
  // Uncomment this when connecting with actual API
  const { data, isLoading } = useSkinAnalysisDetail(id)

  // const data = mockData

  if (!data?.data)
    return <div className='container py-12'>No data available</div>

  return (
    <div className='container py-12'>
      <SkinAnalysisResult results={data?.data} onNewAnalysis={() => {}} />
    </div>
  )
}
