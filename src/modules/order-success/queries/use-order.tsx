import { api } from "@/api";
import { useQuery } from "@tanstack/react-query";

/**
 * GET /store/orders/:id
 *
 * Returns the typed `OrderResponse` (vendorBreakdowns, events,
 * pendingClientAction). The order-success template uses
 * `pendingClientAction` to decide whether to re-invoke the provider SDK
 * (for SDK-driven providers that hadn't completed when the user landed
 * on the success page).
 */
const useOrder = (orderId: string) => {
  return useQuery({
    queryKey: ["order", orderId],
    queryFn: async () => api.order.one(orderId),
    enabled: !!orderId,
  });
};

export default useOrder;
