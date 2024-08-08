import type { FC } from "react"

interface ShippingDetailProps {}

const ShippingDetail: FC<ShippingDetailProps> = () => {
  return (
    <div className=' py-4'>
      <h2 className='text-xl md:text-2xl font-bold'>Shipping Address</h2>
    </div>
  )
}

export default ShippingDetail
