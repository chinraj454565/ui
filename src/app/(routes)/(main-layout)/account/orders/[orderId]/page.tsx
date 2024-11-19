import OrderSingleTemplate from "@/modules/account/templates/order-single"
import type { FC } from "react"

interface OrderSinglePageProps {
  params: {
    orderId: string
  }
}

const OrderSinglePage: FC<OrderSinglePageProps> = ({ params }) => {
  return (
    <div>
      <OrderSingleTemplate id={params.orderId} />
    </div>
  )
}

export default OrderSinglePage
