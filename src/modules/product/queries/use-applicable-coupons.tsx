import { discountClient } from "@/api/clients/DiscountClient";
import { useQuery } from "@tanstack/react-query";

export const useApplicableCoupons = (
  productId: string,
  platform?: "WEB" | "APP",
) => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["applicable-coupons", productId, platform],
    queryFn: () => discountClient.getApplicableCoupons({ productId, platform }),
    enabled: !!productId,
    staleTime: 300_000, // 5 minutes cache
  });

  return {
    coupons: data?.data || [],
    isLoading,
    error,
  };
};
