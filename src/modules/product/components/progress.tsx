import { Progress, Tooltip } from "@mantine/core"
import type { FC } from "react"

interface ReviewProgressProps {
  value: number
  label: string
  total: number
}

const ReviewProgress: FC<ReviewProgressProps> = ({ value, total, label }) => {
  const percentage = total === 0 ? 0 : (value / total) * 100

  return (
    <div className='flex items-center gap-4 w-full'>
      {/* Rating Label + Star */}
      <div className='flex items-center justify-end w-10'>
        <span className='text-sm font-semibold'>{label}</span>
        <span className='text-yellow-400 ml-1'>★</span>
      </div>

      {/* Progress Bar */}
      <Tooltip label={`${value} out of ${total}`} withArrow>
        <Progress
          className='flex-1'
          color='dark'
          value={percentage}
          size='sm'
          radius='xs'
        />
      </Tooltip>

      {/* Count */}
      <div className='w-6 text-right'>
        <p className='text-sm font-semibold text-gray-700'>{value}</p>
      </div>
    </div>
  )
}

export default ReviewProgress
