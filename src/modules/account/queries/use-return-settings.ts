import { returnOrderClient } from "@/api/clients/return-order-client";
import { IReturnSettings } from "@/modules/types/order";
import { useQuery } from "@tanstack/react-query";

export const useReturnSettings = () => {
  return useQuery({
    queryKey: ["return-settings"],
    queryFn: async () => {
      const response = await returnOrderClient.getReturnSettings();
      return response.data.data as IReturnSettings;
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};
