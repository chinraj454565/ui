import { Skeleton } from "@mantine/core"

const ProductCardLoader = () => {
  return (
    <div className='py-3 block'>
      <div className='w-[245px] bg-white rounded relative shadow-[0_0_20px_rgba(0,0,0,0.1)]'>
        <Skeleton height={245} radius='lg' className='w-[245px] mx-auto' />

        <div className='p-4'>
          {/* Title */}
          <Skeleton height={48} radius='sm' className='mb-2' />

          {/* Rating */}
          <div className='flex items-center gap-1 my-2'>
            <Skeleton height={16} width={80} radius='sm' />
            <Skeleton height={16} width={60} radius='sm' />
          </div>

          {/* Price */}
          <div className='flex items-center gap-2 pb-3 pt-2'>
            <Skeleton height={24} width={80} radius='sm' />
            <Skeleton height={20} width={60} radius='sm' />
          </div>
        </div>

        {/* Add to Cart Button */}
        <Skeleton height={44} radius='md' className='w-full' />
      </div>
    </div>
  )
}

export default ProductCardLoader
