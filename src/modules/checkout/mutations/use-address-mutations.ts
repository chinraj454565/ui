import { api } from "@/api"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "react-toastify"

export const useAddressMutations = (cartId: string) => {
  const queryClient = useQueryClient()

  const deleteAddress = useMutation({
    mutationFn: (addressId: string) => api.customer.deleteAddress(addressId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["addresses"] })
      toast.success("Address deleted successfully.")
    },
  })

  const updateCartShippingAddress = useMutation({
    mutationFn: (addressId: string) =>
      api.cart.updateCartById(cartId, {
        shipping_address_id: addressId,
      }),
    onSuccess: () => {
      toast.success("Shipping address updated successfully.")
      queryClient.invalidateQueries({ queryKey: ["cart"] })
    },
  })

  return { deleteAddress, updateCartShippingAddress }
}
