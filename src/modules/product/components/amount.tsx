import { PricedVariant } from "@medusajs/medusa/dist/types/pricing"
import type { FC } from "react"

interface AmountProps {
  variant: PricedVariant
}

const Amount: FC<AmountProps> = ({ variant }) => {
  const originalPrice = variant.prices?.find((price) => {
    return price.currency_code === "inr" && price.price_list_id === null
  })
  const salePrice = variant.prices?.find((price) => {
    return (
      price.currency_code === "inr" && price.price_list?.type === "override"
    )
  })
  return (
    <div className='flex gap-2'>
      <p className='text-2xl font-semibold'>
        {salePrice
          ? `₹ ${(salePrice.amount / 100).toFixed(2)}`
          : `₹ ${((originalPrice?.amount ?? 0) / 100).toFixed(2)}`}
      </p>
      <p className='line-through text-gray-400 font-semibold'>
        {salePrice ? `₹ ${(originalPrice?.amount ?? 0) / 100}` : ""}
      </p>
      <p className='text-green-500 font-semibold'>
        {salePrice
          ? `(${Math.round(
              (((originalPrice?.amount ?? 0) - salePrice.amount) /
                (originalPrice?.amount ?? 1)) *
                100
            )}% off)`
          : ""}
      </p>
    </div>
  )
}

export default Amount
