import { Skeleton } from "@mantine/core"

const ProductHorizontalCardLoader = () => {
  return (
    <div className='py-3'>
      <div className='w-[340px] bg-white flex flex-row items-center rounded relative shadow-[0_0_20px_rgba(0,0,0,0.1)]'>
        <Skeleton width={130} height={130} radius='lg' />
        <div className='flex flex-col flex-1'>
          <div className='p-4'>
            <Skeleton height={48} width='100%' radius='sm' className='mb-2' />
            <Skeleton height={20} width={120} radius='sm' className='mb-2' />
            <div className='flex items-center gap-2 pb-3 pt-2'>
              <Skeleton height={24} width={80} radius='sm' />
              <Skeleton height={20} width={60} radius='sm' />
            </div>
          </div>
        </div>
      </div>
      <Skeleton height={44} width='100%' radius='md' className='mt-0' />
    </div>
  )
}

export default ProductHorizontalCardLoader
