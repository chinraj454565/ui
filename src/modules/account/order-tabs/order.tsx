import type { FC } from "react"
import OrderHistoryCard from "../components/order-history-card"
import RangeInput from "../components/range-input"

interface OrderTabsProps {}

const OrderTabs: FC<OrderTabsProps> = () => {
  return (
    <div className='py-3'>
      <div className='flex items-center gap-2'>
        <p className='text-sm font-semibold'>4 order placed in</p>
        <RangeInput />
      </div>

      <div className='mt-6 space-y-3'>
        <OrderHistoryCard />
        <OrderHistoryCard />
        <OrderHistoryCard />
      </div>
    </div>
  )
}

export default OrderTabs
