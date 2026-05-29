import { api } from "@/api";
import { ListOrdersParams, OrderStatus } from "@/modules/types/order";
import { useQuery } from "@tanstack/react-query";

/**
 * Re-exported so the legacy account UI can keep importing
 * `FindAllOrderParams`/`OrderStatus` from this module during the
 * migration. The pre-migration `DateRange` / `search` / string-status
 * filters are no longer supported by the API.
 */
export type FindAllOrderParams = ListOrdersParams;
export type { OrderStatus };

export const useOrders = (params: FindAllOrderParams = {}) => {
  return useQuery({
    queryKey: ["orders", params],
    queryFn: () => api.order.list(params),
  });
};
