import { api } from "@/api";
import { OrderResponse, VerifyPaymentRequest } from "@/modules/types/order";
import { useMutation, useQueryClient } from "@tanstack/react-query";

interface VerifyPaymentArgs {
  orderId: string;
  body: VerifyPaymentRequest;
}

/**
 * POST /store/orders/:id/payment-verify
 *
 * Confirms a Razorpay payment server-side. Called from the SDK `handler`
 * with the ids/signature Razorpay returns; on success the order is
 * `confirmed`/`paid`. Refreshes the affected order caches so the UI
 * reflects the new status without a manual reload.
 *
 * No toast here — callers own the success/failure UX (the checkout flow
 * routes, the retry buttons stay on the page).
 */
export const useVerifyPaymentMutation = () => {
  const queryClient = useQueryClient();

  return useMutation<OrderResponse, unknown, VerifyPaymentArgs>({
    mutationFn: async ({ orderId, body }) => {
      const response = await api.order.verifyPayment(orderId, body);
      return response.data.data as OrderResponse;
    },
    onSuccess: (order) => {
      queryClient.invalidateQueries({ queryKey: ["order", order.id] });
      queryClient.invalidateQueries({ queryKey: ["orders"] });
    },
  });
};
