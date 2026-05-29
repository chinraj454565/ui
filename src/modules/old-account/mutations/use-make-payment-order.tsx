import { useMutation, useQueryClient } from "@tanstack/react-query";

/**
 * NOTE — disabled during the order-API migration.
 *
 * The new contract has no `POST /store/orders/:id/make-payment` route.
 * Retrying payment for a `pending_payment` order is now driven by the
 * `pendingClientAction` payload returned on `GET /store/orders/:id` —
 * the storefront re-invokes the provider SDK (Razorpay et al.) with
 * that payload, and the provider's verify webhook flips the order to
 * `confirmed` / `paid` on success.
 *
 * Kept as a stub so existing call sites still compile until they are
 * migrated to the SDK-driven retry flow.
 *
 * @deprecated See `pendingClientAction` on the order response.
 */
export const useMakePaymentOrderMutation = () => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const _queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (_orderId: string) => {
      throw new Error(
        "useMakePaymentOrderMutation is disabled: drive the SDK retry " +
          "from the order's pendingClientAction payload instead.",
      );
    },
  });
};

/* -------------------------------------------------------------- *
 * Legacy implementation (pre-migration).                          *
 * -------------------------------------------------------------- */

// import { api } from "@/api";
// import { toast } from "react-toastify";
//
// export const useMakePaymentOrderMutationLegacy = () => {
//   const queryClient = useQueryClient();
//   return useMutation({
//     mutationFn: async (orderId: string) => {
//       return api.order.makePayment(orderId);
//     },
//     onSuccess: () => {
//       toast.success("Payment initiated successfully");
//       queryClient.invalidateQueries({ queryKey: ["orders"] });
//     },
//     onError: () => {
//       toast.error("Failed to initiate payment");
//     },
//   });
// };
