import { api } from "@/api"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useCartManager } from "../queries/use-cart-manager"

export const useApplyDiscounts = () => {
  const { cart } = useCartManager()
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (code: string) => {
      const response = await api.cart.applyDiscounts(cart?.id!, code)
      return response.data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] })
    },
  })
}
