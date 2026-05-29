import { returnOrderClient } from "@/api/clients/ReturnOrderClient";
import { ReturnResponse } from "@/modules/types/order";
import { useQuery } from "@tanstack/react-query";

/**
 * GET /store/orders/:id/returns/:returnId
 *
 * Returns the full `ReturnResponse` (lines + photos + timestamps for
 * every lifecycle step). Returns 404 for ids that don't belong to the
 * caller (no-leak rule) — React Query will surface that as an error.
 */
export const useReturnDetail = (
  orderId: string | undefined,
  returnId: string | undefined,
  options: { enabled?: boolean } = {},
) => {
  const enabled = (options.enabled ?? true) && !!orderId && !!returnId;

  return useQuery({
    queryKey: ["return", orderId, returnId],
    queryFn: async () => {
      const response = await returnOrderClient.getReturnDetails(
        orderId as string,
        returnId as string,
      );
      return response.data.data as ReturnResponse;
    },
    enabled,
  });
};
