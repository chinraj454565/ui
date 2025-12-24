import { useQuery } from "@tanstack/react-query"
import { api } from "@/api"

export const useBestPairedTogether = (
  cartId: string | null,
  page: number = 1,
  limit: number = 10
) => {
  return useQuery({
    queryKey: ["best-paired-together", cartId, page, limit],
    queryFn: () => {
      if (!cartId) throw new Error("Cart ID is required")
      return api.cart.getBestPairedTogether(cartId, page, limit)
    },
    enabled: !!cartId,
  })
}

export default useBestPairedTogether
