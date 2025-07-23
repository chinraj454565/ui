import type { FC } from "react"
import { useOrderProvider } from "../../providers/order-provider"
import { default as OrderCard } from "../order-card"
import OrderCardLoading from "../order-card-loading"
import RangeInput from "../range-input"

interface OrderListsProps {}

const OrderLists: FC<OrderListsProps> = () => {
  const { ordersData, isOrdersLoading } = useOrderProvider()
  return (
    <div className='py-3'>
      <div className='flex items-center gap-2'>
        <p className='text-sm font-semibold'>
          {ordersData?.data?.meta?.total} order placed in
        </p>
        <RangeInput />
      </div>

      <div className='mt-6 space-y-3'>
        {isOrdersLoading ? (
          <>
            <OrderCardLoading />
            <OrderCardLoading />
            <OrderCardLoading />
            <OrderCardLoading />
          </>
        ) : (
          ordersData?.data?.data?.map((order) => (
            <OrderCard order={order} key={order.id} />
          ))
        )}
      </div>
    </div>
  )
}

export default OrderLists
