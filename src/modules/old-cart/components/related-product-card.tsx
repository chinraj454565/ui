import { Button, Rating } from "@mantine/core"
import Image from "next/image"
import type { FC } from "react"

interface RelatedProductCardProps {}

const RelatedProductCard: FC<RelatedProductCardProps> = () => {
  return (
    <div className='bg-white shadow-card  flex md:px-4 px-3 py-4'>
      <div className='w-[60px] md:w-20 mr-3'>
        <Image
          src='/review-img.jpeg'
          className='w-full h-full object-cover'
          alt='product'
          width={60}
          height={60}
        />
      </div>
      <div className='flex-1 flex justify-between flex-col'>
        <div>
          <p className='uppercase text-sm font-semibold'>
            Beauty Barn Collection
          </p>
          <p className='text-sm'>Slant Tweezer</p>
        </div>
        <div className='flex items-center gap-2'>
          <Rating value={4} color='primary' readOnly />
          <span className='text-sm'>19</span>
        </div>
        <div>
          <Button variant='outline' radius='xl' color='primary'>
            Add
          </Button>
        </div>
      </div>
      <div>
        <strong className='whitespace-nowrap text-sm'>₹4</strong>
      </div>
    </div>
  )
}

export default RelatedProductCard
