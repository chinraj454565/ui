import { api } from "@/api"
import { useQuery } from "@tanstack/react-query"

export const useCartStockStatus = ({ cartId }: { cartId: string }) => {
  return useQuery({
    queryKey: ["cart-stock-status"],
    queryFn: () => api.cart.getCartStockStatus(cartId),
    refetchOnMount: true,
    refetchOnWindowFocus: true,
    refetchInterval: 1000,
    refetchOnReconnect: true,
    refetchIntervalInBackground: true,
  })
}
