import { Skeleton } from "@mantine/core"
import { useSkinAnalysisDetail } from "../queries/skinAnalysis-details"
import SkinAnalysisResult from "../modules/analysis-details"

interface Props {
  id: string
}

export default function SkinAnalysisResultPageTemplate({ id }: Props) {
  const { data, isLoading } = useSkinAnalysisDetail(id)

  if (isLoading) {
    return (
      <div className='container py-12 space-y-10'>
        {/* Header */}
        <div className='space-y-2 text-center'>
          <Skeleton height={32} width={300} mx='auto' />
          <Skeleton height={20} width={250} mx='auto' />
        </div>

        {/* Cards */}
        <div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>
          {[...Array(3)].map((_, i) => (
            <div key={i} className='space-y-3'>
              <Skeleton height={20} width='70%' />
              <Skeleton height={18} width='80%' />
              <Skeleton height={18} width='60%' />
            </div>
          ))}
        </div>

        {/* Visual Analysis Tabs */}
        <div className='space-y-6'>
          <Skeleton height={24} width='30%' />

          {/* Image and Graph */}
          <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
            <Skeleton className='aspect-square rounded-lg' />
            <div className='space-y-5'>
              {[...Array(5)].map((_, i) => (
                <div key={i}>
                  <Skeleton height={16} width='40%' />
                  <Skeleton height={12} radius='xl' />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recommendations Section */}
        <div className='space-y-6'>
          <div className='flex items-center justify-between'>
            <Skeleton height={20} width='30%' />
            <Skeleton height={36} width={160} radius='xl' />
          </div>

          {[...Array(2)].map((_, i) => (
            <div key={i} className='space-y-3'>
              <Skeleton height={18} width='25%' />
              <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6'>
                {[...Array(3)].map((_, j) => (
                  <div
                    key={j}
                    className='rounded-lg border p-3 h-[300px] w-[160px] space-y-3'
                  >
                    <Skeleton className='h-[160px] w-full rounded' />
                    <Skeleton height={16} width='80%' />
                    <Skeleton height={14} width='60%' />
                    <Skeleton height={14} width='40%' />
                    <Skeleton height={32} width='100%' radius='xl' />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (!data?.data) {
    return (
      <div className='container py-24 flex justify-center items-center min-h-[60vh]'>
        <p className='text-gray-500 text-lg'>No data available</p>
      </div>
    )
  }

  return (
    <div className='container py-12'>
      <SkinAnalysisResult results={data?.data} onNewAnalysis={() => {}} />
    </div>
  )
}
