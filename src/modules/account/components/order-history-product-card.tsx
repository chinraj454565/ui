import ProductImage from "@/modules/product/components/product-image"
import { IOrderItem } from "@/modules/types/order"
import type { FC } from "react"

interface OrderProductCardProps {
  orderItem: IOrderItem
}

const OrderProductCard: FC<OrderProductCardProps> = ({ orderItem }) => {
  return (
    <div className='flex gap-2 items-center'>
      <ProductImage product={orderItem?.product} width={100} height={100} />
      <div className='flex flex-col gap-1'>
        <p className='text-sm'>{orderItem.product?.title}</p>
        <p className='text-xs'>Variant: {orderItem.productVariant?.title}</p>

        <p className='text-xs text-primary'>₹ {orderItem.unitPrice}</p>
      </div>
    </div>
  )
}

export default OrderProductCard
