import { api } from "@/api";
import { useQuery } from "@tanstack/react-query";

export const usePaymentMethods = (platform: "web" | "app" = "web") => {
  return useQuery({
    queryKey: ["payment-methods", platform],
    queryFn: () => api.payment.getPaymentMethods(platform),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};
