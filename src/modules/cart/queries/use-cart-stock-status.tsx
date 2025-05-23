import { api } from "@/api"
import { useQuery } from "@tanstack/react-query"

export const useCartStockStatus = ({ cartId }: { cartId: string }) => {
  return useQuery({
    queryKey: ["cart-stock-status", cartId],
    queryFn: () => api.cart.getCartStockStatus(cartId),
    enabled: !!cartId && cartId !== "undefined",
    refetchInterval: 10000,
    refetchOnWindowFocus: true,
  })
}
