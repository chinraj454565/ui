import { returnOrderClient } from "@/api/clients/ReturnOrderClient";
import { ListReturnsParams, ReturnResponse } from "@/modules/types/order";
import { useQuery } from "@tanstack/react-query";

/**
 * GET /store/orders/:id/returns
 *
 * Replaces the legacy `/store/returns/order/:id` lookup. The new
 * endpoint returns every return opened against this order (paginated);
 * callers that previously rendered "the one return for this order"
 * should pick the most recent entry of `data` (the list is most-recent
 * first).
 */
export const useReturnByOrderId = (
  orderId: string,
  params: ListReturnsParams = {},
) => {
  return useQuery({
    queryKey: ["return-by-order", orderId, params],
    queryFn: async () => {
      const response = await returnOrderClient.listForOrder(orderId, params);
      const list = (response.data.data ?? []) as ReturnResponse[];
      return list[0] ?? null;
    },
    enabled: !!orderId,
  });
};
