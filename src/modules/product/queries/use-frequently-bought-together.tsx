import { useQuery } from "@tanstack/react-query"
import { api } from "@/api"
import { IProduct } from "@/modules/types/product"

export const useFrequentlyBoughtTogether = (
  productId: string | null,
  page: number = 1,
  limit: number = 10
) => {
  return useQuery({
    queryKey: ["frequently-bought-together", productId, page, limit],
    queryFn: () => {
      if (!productId) throw new Error("Product ID is required")
      return api.product.getFrequentlyBoughtTogether(productId, page, limit)
    },
    enabled: !!productId,
  })
}

export default useFrequentlyBoughtTogether
