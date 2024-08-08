import type { FC } from "react"
import ShippingDetail from "../sections/shipping-detail"

interface CheckoutTemplateProps {}

const CheckoutTemplate: FC<CheckoutTemplateProps> = () => {
  return (
    <div className='container mx-auto px-4  '>
      <div className='flex'>
        <div className='flex-1 p-6 space-y-6 divide-y-2 divide-black'>
          <h1 className='text-3xl font-serif'>Checkout</h1>
          <ShippingDetail />
        </div>
        <div className='w-[295px] p-6'></div>
      </div>
    </div>
  )
}

export default CheckoutTemplate
