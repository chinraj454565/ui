import { returnOrderClient } from "@/api/clients/return-order-client";
import { ICreateReturnRequest, IReturnOrder } from "@/modules/types/order";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";

export const useCreateReturnRequest = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: ICreateReturnRequest) => {
      const response = await returnOrderClient.createReturnRequest(payload);
      return response.data.data as IReturnOrder;
    },
    onSuccess: (data) => {
      toast.success("Return request submitted successfully");
      queryClient.invalidateQueries({ queryKey: ["customer-returns"] });
      queryClient.invalidateQueries({ queryKey: ["orders"] });
      queryClient.invalidateQueries({ queryKey: ["order", data.orderId] });
    },
    onError: (error: any) => {
      const message =
        error?.response?.data?.message ||
        "Failed to submit return request. Please try again.";
      toast.error(message);
    },
  });
};
