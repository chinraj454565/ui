import OrderHistoryTemplate from "@/modules/account/templates/order-history"
import type { FC } from "react"

interface OrderHistoryPageProps {
  searchParams: {
    tab?: string
  }
}

const OrderHistoryPage: FC<OrderHistoryPageProps> = ({ searchParams }) => {
  return (
    <div className='container px-0'>
      <OrderHistoryTemplate tab={searchParams?.tab} />
    </div>
  )
}

export default OrderHistoryPage
