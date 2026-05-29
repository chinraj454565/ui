import { useQuery } from "@tanstack/react-query";
import { api } from "@/api";
import { IProduct } from "@/modules/types/product";

export const useFrequentlyBoughtTogether = (
  productId: string | null,
  limit: number = 4,
) => {
  return useQuery({
    queryKey: ["frequently-bought-together", productId, limit],
    queryFn: () => {
      if (!productId) throw new Error("Product ID is required");
      return api.product.getFrequentlyBoughtTogether(productId, limit);
    },
    enabled: !!productId,
  });
};

export default useFrequentlyBoughtTogether;
