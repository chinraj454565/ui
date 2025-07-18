export const ReviewCardSkeleton = () => (
  <div className='flex flex-col gap-2 py-3 border-b last:border-none text-sm animate-pulse'>
    <div className='flex items-start gap-2'>
      <div className='bg-gray-200 w-8 h-8 rounded-full' />
      <div className='flex flex-col flex-grow gap-1'>
        <div className='flex justify-between items-center'>
          <div className='w-24 h-3 bg-gray-200 rounded' />
          <div className='w-12 h-2 bg-gray-200 rounded' />
        </div>
        <div className='w-20 h-2 bg-gray-200 rounded' />
      </div>
    </div>
    <div className='pl-10 flex flex-col gap-2 mt-2'>
      <div className='w-28 h-3 bg-gray-200 rounded' />
      <div className='w-full h-2 bg-gray-200 rounded' />
      <div className='w-3/4 h-2 bg-gray-200 rounded' />
      <div className='flex gap-2 mt-2'>
        <div className='w-12 h-12 bg-gray-200 rounded' />
        <div className='w-12 h-12 bg-gray-200 rounded' />
      </div>
    </div>
  </div>
)
