import { Progress, Tooltip } from "@mantine/core"
import type { FC } from "react"

interface ReviewProgressProps {
  value: number
  label: string
  total: number
}

const ReviewProgress: FC<ReviewProgressProps> = ({ value, total, label }) => {
  return (
    <div className='flex items-center gap-1'>
      <p className='text-sm font-bold'>{label}</p>
      <Tooltip label={`${value} out of ${total}`}>
        <Progress
          className='flex-1'
          color='primary'
          value={(value / total) * 100}
        />
      </Tooltip>
    </div>
  )
}

export default ReviewProgress
