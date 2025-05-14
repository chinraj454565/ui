import OrderSuccessTemplate from "@/modules/order-success/templates"
import type { FC } from "react"

interface OrderSuccessPageProps {
  params: {
    id: string
  }
}

const OrderSuccessPage: FC<OrderSuccessPageProps> = ({ params }) => {
  return (
    <>
      <OrderSuccessTemplate id={params.id} />
    </>
  )
}

export default OrderSuccessPage
