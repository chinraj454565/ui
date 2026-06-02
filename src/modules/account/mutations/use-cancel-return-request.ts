import { returnOrderClient } from "@/api/clients/ReturnOrderClient";
import { ReturnResponse } from "@/modules/types/order";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";

interface CancelReturnArgs {
  orderId: string;
  returnId: string;
}

/**
 * POST /store/orders/:id/returns/:returnId/cancel
 *
 * Customer-driven withdrawal — allowed only before courier pickup. Once
 * `pickedUpAt` is stamped the API returns 409 CONFLICT and the
 * vendor/admin paths take over (no `reason` body is accepted on this
 * route in the new contract).
 */
export const useCancelReturnRequest = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ orderId, returnId }: CancelReturnArgs) => {
      const response = await returnOrderClient.cancelReturnRequest(
        orderId,
        returnId,
      );
      return response.data.data as ReturnResponse;
    },
    onSuccess: (data, { orderId, returnId }) => {
      toast.success("Return request cancelled successfully");
      queryClient.invalidateQueries({ queryKey: ["customer-returns"] });
      queryClient.invalidateQueries({ queryKey: ["returns", orderId] });
      queryClient.invalidateQueries({ queryKey: ["return-by-order", orderId] });
      queryClient.invalidateQueries({ queryKey: ["return", orderId, returnId] });
      queryClient.invalidateQueries({ queryKey: ["orders"] });
      queryClient.invalidateQueries({ queryKey: ["order", data.orderId] });
      queryClient.invalidateQueries({
        queryKey: ["return-eligibility", orderId],
      });
    },
    onError: (error: any) => {
      const message =
        error?.response?.data?.message ||
        "Failed to cancel return request. Please try again.";
      toast.error(message);
    },
  });
};
