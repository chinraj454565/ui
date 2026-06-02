import { returnOrderClient } from "@/api/clients/ReturnOrderClient";
import { CreateReturnRequest, ReturnResponse } from "@/modules/types/order";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";

interface CreateReturnArgs {
  orderId: string;
  payload: CreateReturnRequest;
}

/**
 * POST /store/orders/:id/returns
 *
 * Opens a return against one sub-order. The service validates ownership,
 * window expiry, that each line's quantity <= delivered quantity, and
 * that the chosen reason is in the vendor's `eligibleReasons`. On
 * success we invalidate the orders list, the order detail, and the
 * per-order returns list so the UI reflects the new return immediately.
 */
export const useCreateReturnRequest = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ orderId, payload }: CreateReturnArgs) => {
      const response = await returnOrderClient.createReturnRequest(
        orderId,
        payload,
      );
      return response.data.data as ReturnResponse;
    },
    onSuccess: (data, { orderId }) => {
      toast.success("Return request submitted successfully");
      queryClient.invalidateQueries({ queryKey: ["customer-returns"] });
      queryClient.invalidateQueries({ queryKey: ["returns", orderId] });
      queryClient.invalidateQueries({ queryKey: ["return-by-order", orderId] });
      queryClient.invalidateQueries({ queryKey: ["orders"] });
      queryClient.invalidateQueries({ queryKey: ["order", orderId] });
      queryClient.invalidateQueries({
        queryKey: ["return-eligibility", orderId],
      });
      // Refresh the just-created return's detail cache.
      queryClient.invalidateQueries({ queryKey: ["return", orderId, data.id] });
    },
    onError: (error: any) => {
      const message =
        error?.response?.data?.message ||
        "Failed to submit return request. Please try again.";
      toast.error(message);
    },
  });
};
