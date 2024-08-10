import Image from "next/image"
import type { FC } from "react"

interface OrderHistoryProductCardProps {}

const OrderHistoryProductCard: FC<OrderHistoryProductCardProps> = () => {
  return (
    <div className='flex gap-2 items-center'>
      <Image
        src='/review-img.jpeg'
        alt='product'
        className='w-[100px] h-[100px] object-cover'
        width={100}
        height={100}
      />
      <div className='flex flex-col gap-1'>
        <p className='text-sm'>
          Lilybyred Bloody Liar Coating Tint 4g No.5 Talented Peach
        </p>
        <p className='text-xs'>Sold by: ETrade Online</p>
        <p className='text-xs'>
          Replacement may be possible through 09-Aug-2024
        </p>
        <p className='text-xs text-primary'>₹ 248.00</p>
      </div>
    </div>
  )
}

export default OrderHistoryProductCard
