import { api } from "@/api";
import { StorePlatform } from "@/api/clients/OrderClient";
import {
  OrderPendingClientAction,
  OrderResponse,
  PlaceOrderRequest,
} from "@/modules/types/order";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";

interface PlaceOrderArgs {
  body: PlaceOrderRequest;
  /** Defaults to WEB. */
  platform?: StorePlatform;
  /** Override the cart token (otherwise read from localStorage). */
  cartToken?: string | null;
}

export interface PlaceOrderResult {
  order: OrderResponse;
  /**
   * Convenience pointer to `order.pendingClientAction`. Storefronts
   * branch on this: when present, hand the payload to the provider SDK
   * (Razorpay etc.) to finish payment; when null, the order is already
   * confirmed (COD / manual) and the user can be routed straight to the
   * success page.
   */
  pendingClientAction: OrderPendingClientAction | null;
}

/**
 * POST /store/checkout/place-order
 *
 * Converts the active cart into an order. Requires a cart token
 * (sourced from localStorage by default; OrderClient reads it from the
 * same key CartClient writes).
 *
 * Toast policy: we only surface payment/provider/cart errors here. The
 * caller is responsible for routing on success — the order may be
 * `confirmed` (synchronous providers) or still `pending_payment`
 * (SDK-driven providers) and those paths differ.
 */
export const usePlaceOrderMutation = () => {
  const queryClient = useQueryClient();

  return useMutation<PlaceOrderResult, unknown, PlaceOrderArgs>({
    mutationFn: async ({ body, platform, cartToken }) => {
      const response = await api.order.placeOrder(body, {
        platform,
        cartToken,
      });
      const order = response.data.data as OrderResponse;
      return { order, pendingClientAction: order.pendingClientAction };
    },
    onSuccess: ({ order }) => {
      // Cart converts -> "active" cart cache is no longer valid;
      // order caches need to be aware of the newly placed order.
      queryClient.invalidateQueries({ queryKey: ["cart"] });
      queryClient.invalidateQueries({ queryKey: ["orders"] });
      queryClient.setQueryData(["order", order.id], order);
    },
    onError: (error: any) => {
      const message =
        error?.response?.data?.message ||
        "Failed to place your order. Please try again.";
      toast.error(message);
    },
  });
};
