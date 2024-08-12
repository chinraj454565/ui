import { Progress } from "@mantine/core"
import type { FC } from "react"

interface ReviewProgressProps {
  value: number
  label: string
}

const ReviewProgress: FC<ReviewProgressProps> = ({ value, label }) => {
  return (
    <div className='flex items-center gap-1'>
      <p className='text-sm font-bold'>{label}</p>
      <Progress value={value} className='flex-1' color='primary' />
    </div>
  )
}

export default ReviewProgress
