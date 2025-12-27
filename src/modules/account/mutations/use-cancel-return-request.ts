import { returnOrderClient, ICancelReturnRequest } from "@/api/clients/ReturnOrderClient";
import { IReturnOrder } from "@/modules/types/order";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";

export const useCancelReturnRequest = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, reason }: { id: string; reason?: string }) => {
      const response = await returnOrderClient.cancelReturnRequest(id, {
        reason: reason || "",
      });
      return response.data.data as IReturnOrder;
    },
    onSuccess: (data) => {
      toast.success("Return request cancelled successfully");
      queryClient.invalidateQueries({ queryKey: ["customer-returns"] });
      queryClient.invalidateQueries({ queryKey: ["return-by-order", data.orderId] });
      queryClient.invalidateQueries({ queryKey: ["orders"] });
      queryClient.invalidateQueries({ queryKey: ["order", data.orderId] });
    },
    onError: (error: any) => {
      const message =
        error?.response?.data?.message ||
        "Failed to cancel return request. Please try again.";
      toast.error(message);
    },
  });
};

