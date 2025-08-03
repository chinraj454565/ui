import { IProductVariant } from "@/modules/types/product"
import { Divider } from "@mantine/core"
import type { FC } from "react"

interface AmountProps {
  variant: IProductVariant | null | undefined
}

const Amount: FC<AmountProps> = ({ variant }) => {
  if (!variant || !variant.currentPrice) {
    return <div>Price not available</div>
  }

  const price = variant.currentPrice ?? 0
  const originalPrice = variant.originalPrice ?? 0

  const hasDiscount = originalPrice > price
  const discountPercent = hasDiscount
    ? Math.round(((originalPrice - price) / originalPrice) * 100)
    : 0

  return (
    <div className='flex flex-col gap-1'>
      <div className='flex gap-2 items-center'>
        <p className='text-2xl font-semibold text-black'>₹ {price}</p>

        {hasDiscount && (
          <>
            <p className='line-through text-gray-400 font-semibold'>
              ₹ {originalPrice}
            </p>
            <Divider orientation='vertical' className='mx-4' />

            <p className='font-semibold' style={{ color: "#068743" }}>
              {discountPercent}% OFF
            </p>
          </>
        )}
      </div>
      <p className='text-sm text-gray-400'>Inclusive of all taxes</p>
    </div>
  )
}

export default Amount
