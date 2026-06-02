import type { FC } from "react";
import { useOrderProvider } from "../../providers/order-provider";
import { default as OrderCard } from "../order-card";
import OrderCardLoading from "../order-card-loading";

/**
 * Renders the paginated orders list. The new `GET /store/orders`
 * contract returns `data: OrderResponse[]` plus a top-level
 * `metadata: { total, limit, offset, hasMore }` (not the legacy
 * `meta: { total, currentPage, lastPage }`). Total/page math is done
 * once in the provider; this component just reads the result.
 */
const OrderLists: FC = () => {
  const { ordersData, isOrdersLoading, totalCount } = useOrderProvider();

  const orders = ordersData?.data?.data ?? [];

  return (
    <div className="py-3">
      <div className="flex items-center gap-2">
        <p className="text-sm font-semibold">
          {totalCount} {totalCount === 1 ? "order" : "orders"} placed
        </p>
      </div>

      <div className="mt-6 space-y-3">
        {isOrdersLoading ? (
          <>
            <OrderCardLoading />
            <OrderCardLoading />
            <OrderCardLoading />
            <OrderCardLoading />
          </>
        ) : orders.length === 0 ? (
          <p className="text-sm text-gray-500">No orders to show.</p>
        ) : (
          orders.map((order) => <OrderCard order={order} key={order.id} />)
        )}
      </div>
    </div>
  );
};

export default OrderLists;
