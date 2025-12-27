import { returnOrderClient } from "@/api/clients/return-order-client";
import { IReturnOrder } from "@/modules/types/order";
import { useQuery } from "@tanstack/react-query";

export const useReturnByOrderId = (orderId: string) => {
  return useQuery({
    queryKey: ["return-by-order", orderId],
    queryFn: async () => {
      const response = await returnOrderClient.getReturnByOrderId(orderId);
      return response.data.data as IReturnOrder | null;
    },
    enabled: !!orderId,
  });
};

