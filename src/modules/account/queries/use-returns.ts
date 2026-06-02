import { returnOrderClient } from "@/api/clients/ReturnOrderClient";
import { ListReturnsParams } from "@/modules/types/order";
import { useQuery } from "@tanstack/react-query";

/**
 * GET /store/orders/:id/returns
 *
 * Paginated returns opened against this order. Use this when you need
 * the full list (e.g. "Returns" tab on the order detail page). For the
 * common "is there a return on this order?" check, `useReturnByOrderId`
 * picks the most recent entry from the same response.
 */
export const useReturns = (
  orderId: string | undefined,
  params: ListReturnsParams = {},
  options: { enabled?: boolean } = {},
) => {
  const enabled = (options.enabled ?? true) && !!orderId;

  return useQuery({
    queryKey: ["returns", orderId, params],
    queryFn: async () => {
      const response = await returnOrderClient.listForOrder(
        orderId as string,
        params,
      );
      return response.data;
    },
    enabled,
  });
};
