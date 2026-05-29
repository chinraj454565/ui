import { api } from "@/api";
import { CancelOrderRequest } from "@/modules/types/order";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";

interface CancelOrderArgs {
  orderId: string;
  /** Optional 1..500 char reason shown in the audit log. */
  reason?: string;
}

/**
 * POST /store/orders/:id/cancel
 *
 * The legacy hook accepted a bare string for backwards compatibility;
 * we keep that overload so old call sites compile, while new callers
 * can pass `{ orderId, reason }` to thread the cancellation reason.
 */
export const useCancelOrderMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (args: CancelOrderArgs | string) => {
      const orderId = typeof args === "string" ? args : args.orderId;
      const body: CancelOrderRequest =
        typeof args === "string" || !args.reason
          ? {}
          : { reason: args.reason };
      return api.order.cancel(orderId, body);
    },
    onSuccess: (_response, args) => {
      const orderId = typeof args === "string" ? args : args.orderId;
      toast.success("Order cancelled successfully");
      queryClient.invalidateQueries({ queryKey: ["orders"] });
      queryClient.invalidateQueries({ queryKey: ["order", orderId] });
    },
    onError: (error: any) => {
      const message =
        error?.response?.data?.message || "Failed to cancel order";
      toast.error(message);
    },
  });
};
