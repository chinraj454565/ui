import { FC } from "react"
import { PiInfoLight } from "react-icons/pi"

interface PriceDetailsProps {
  itemCount: number
  subtotal: number
  shippingTotal: number
  discountTotal?: number
  className?: string
  onToggleShippingDetails?: () => void
  currencyFormatter: (value: number) => string
}

const PriceDetails: FC<PriceDetailsProps> = ({
  itemCount,
  subtotal,
  shippingTotal,
  onToggleShippingDetails,
  currencyFormatter,
  discountTotal = 0,
  className = "",
}) => {
  const finalTotal = subtotal - discountTotal + shippingTotal

  return (
    <div className={`${className} border rounded-md p-4 m-3 `}>
      <h2 className='font-semibold text-sm mb-3'>Price Details</h2>
      <div className='text-sm space-y-3'>
        <div className='flex justify-between'>
          <span>
            Bag MRP ({itemCount} {itemCount === 1 ? "Item" : "Items"})
          </span>

          <span className='font-medium'>{currencyFormatter(subtotal)}</span>
        </div>

        {discountTotal > 0 && (
          <div className='flex justify-between'>
            <span>Bag Discount</span>
            <span className=''>{currencyFormatter(discountTotal)}</span>
          </div>
        )}

        <div className='flex justify-between'>
          <button
            className='flex items-center gap-1'
            onClick={onToggleShippingDetails}
          >
            <span>Shipping</span>
            <PiInfoLight size={16} />
          </button>
          <span>
            {shippingTotal === 0 ? (
              <span className='text-red-500 font-medium'>FREE</span>
            ) : (
              currencyFormatter(shippingTotal)
            )}
          </span>
        </div>

        <hr />

        <div className='flex justify-between font-semibold text-[18px] mt-2'>
          <span>You Pay</span>
          <span>{currencyFormatter(finalTotal)}</span>
        </div>
      </div>
    </div>
  )
}

export default PriceDetails
