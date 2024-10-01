import { IProductVariant } from "@/modules/types/product"
import type { FC } from "react"

interface AmountProps {
  variant: IProductVariant | null | undefined
}

const Amount: FC<AmountProps> = ({ variant }) => {
  if (!variant || !variant.currentPrice) {
    return <div>Price not available</div>
  }
  console.log("variant price", variant)

  const price = variant.currentPrice ?? 0
  const originalPrice = variant.originalPrice ?? 0
  const salePrice = variant.salePrices?.[0] ?? null

  // const displayPrice = salePrice ?? price;
  // const discount = salePrice
  // 	? Math.round(((originalPrice - salePrice) / originalPrice) * 100)
  // 	: 0;

  const displayPrice = price
  const discount = 0

  return (
    <div className='flex gap-2'>
      <p className='text-2xl font-semibold'>
        ₹ {(displayPrice ?? 0).toFixed(2)}
      </p>
      {originalPrice > price && (
        <>
          <p className='line-through text-gray-400 font-semibold'>
            ₹ {originalPrice.toFixed(2)}
          </p>
        </>
      )}
      {salePrice && salePrice < originalPrice && (
        <>
          <p className='line-through text-gray-400 font-semibold'>
            ₹ {originalPrice.toFixed(2)}
          </p>
        </>
      )}
    </div>
  )
}

export default Amount
