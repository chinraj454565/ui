import type { FC } from "react"
import Delivery from "../sections/delivery"
import PaymentMethod from "../sections/payment-method"
import ShippingDetail from "../sections/shipping-detail"

interface CheckoutTemplateProps {}

const CheckoutTemplate: FC<CheckoutTemplateProps> = () => {
  return (
    <div className='max-w-6xl mx-auto px-4  '>
      <div className='flex px-6'>
        <div className='flex-1 p-6 space-y-6 divide-y-2 divide-black'>
          <h1 className='text-3xl font-serif'>Checkout</h1>
          <ShippingDetail />
          <Delivery />
          <PaymentMethod />
        </div>
        <div className='w-[295px] p-6'></div>
      </div>
    </div>
  )
}

export default CheckoutTemplate
