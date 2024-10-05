import { Skeleton } from "@mantine/core"
import type { FC } from "react"

const WishlistProductSkeleton: FC = () => {
  return (
    <div className='grid border-b pb-14 lg:grid-cols-[1fr_13%_25%] sm:grid-cols-[1fr_13%] grid-cols-[1fr] justify-between pt-5'>
      <div className='flex-1'>
        <div className='group flex gap-2 items-center'>
          <Skeleton width={97} height={97} />
          <div>
            <Skeleton width={150} height={20} className='mb-2' />
            <Skeleton width={120} height={16} className='mb-1' />
            <Skeleton width={100} height={14} />
          </div>
        </div>
      </div>
      <div>
        <Skeleton width={60} height={20} className='mt-3 lg:mt-0' />
      </div>
      <div className='flex lg:justify-end pt-3 lg:pt-0 gap-2'>
        <Skeleton width={120} height={36} />
        <Skeleton width={36} height={36} />
      </div>
    </div>
  )
}

export default WishlistProductSkeleton
