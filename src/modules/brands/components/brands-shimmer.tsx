// components/BrandsShimmer.tsx

import type { FC } from "react"
import clsx from "clsx"

const shimmerCount = 10

const BrandsShimmer: FC = () => {
  return (
    <div className='grid lg:grid-cols-5 md:grid-cols-4 sm:grid-cols-3 grid-cols-2 gap-4 p-4'>
      {Array.from({ length: shimmerCount }).map((_, idx) => (
        <div
          key={idx}
          className='flex flex-col pt-5 items-center bg-white shadow border rounded-md overflow-hidden animate-pulse'
        >
          <div className='w-full h-32 bg-gray-200 rounded' />
          <div className='p-2 w-full'>
            <div className='h-4 bg-gray-200 rounded w-3/4 mx-auto mt-2' />
          </div>
        </div>
      ))}
    </div>
  )
}

export default BrandsShimmer
