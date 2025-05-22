import { useQuery } from "@tanstack/react-query"
import { api } from "@/api"
import { IProduct } from "@/modules/types/product"

export const useSimilarProducts = (productId: string | null, limit = 10) => {
  return useQuery({
    queryKey: ["similar-products", productId, limit],
    queryFn: () => {
      if (!productId) throw new Error("Product ID is required")
      return api.product.getSimilarProducts(productId, limit)
    },
  })
}

export default useSimilarProducts
