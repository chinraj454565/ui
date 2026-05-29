import { api } from "@/api";
import { ListOrdersParams, OrderStatus } from "@/modules/types/order";
import { useQuery } from "@tanstack/react-query";

/**
 * Re-exported so existing callers can keep importing `OrderStatus` /
 * `FindAllOrderParams` from this module during the migration.
 *
 * The new contract (`GET /store/orders`) only accepts `page`, `limit`,
 * and a strict `status` literal — the legacy `dateRange` / `startDate`
 * / `endDate` / `search` / `status=all` params are gone. Anything not
 * in `ListOrdersParams` will be rejected with a 400 by the API.
 */
export type FindAllOrderParams = ListOrdersParams;
export type { OrderStatus };

/**
 * Paginated list of the signed-in customer's orders. Newest first.
 *
 * The legacy date/search params are no longer supported server-side —
 * only `page`, `limit`, and `status` (typed) are accepted. `status`
 * must be omitted entirely when the caller wants "all orders"; the
 * empty string and `"all"` are rejected by the validator.
 */
export const useOrders = (params: FindAllOrderParams = {}) => {
  // Strip undefined fields so they don't show up as `key=undefined` in
  // the querystring. Particularly important for `status`: the new API
  // rejects any value outside the allowed literal union, so omitting
  // the key entirely is the only way to request "no status filter".
  const cleanParams: FindAllOrderParams = {};
  if (typeof params.page === "number" && Number.isFinite(params.page)) {
    cleanParams.page = params.page;
  }
  if (typeof params.limit === "number" && Number.isFinite(params.limit)) {
    cleanParams.limit = params.limit;
  }
  if (params.status) {
    cleanParams.status = params.status;
  }

  return useQuery({
    queryKey: ["orders", cleanParams],
    queryFn: () => api.order.list(cleanParams),
  });
};
