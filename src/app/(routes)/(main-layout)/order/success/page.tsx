import OrderSuccessTemplate from "@/modules/order-success/templates"
import type { FC } from "react"

interface OrderSuccessPageProps {}

const OrderSuccessPage: FC<OrderSuccessPageProps> = () => {
  return (
    <>
      <OrderSuccessTemplate />
    </>
  )
}

export default OrderSuccessPage
