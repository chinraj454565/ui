import { api } from "@/api"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "react-toastify"

export const useAddressMutations = (cartId: string) => {
  const queryClient = useQueryClient()

  console.log("useAddressMutations - Initialized with cart ID:", cartId)

  const deleteAddress = useMutation({
    mutationFn: (addressId: string) => {
      console.log("deleteAddress - Deleting address:", addressId)
      return api.customer.deleteAddress(addressId)
    },
    onSuccess: () => {
      console.log("deleteAddress - Address deleted successfully")
      queryClient.invalidateQueries({ queryKey: ["addresses"] })
      toast.success("Address deleted successfully.")
    },
    onError: (error) => {
      console.error("deleteAddress - Error deleting address:", error)
      toast.error("Failed to delete address.")
    },
  })

  const updateCartShippingAddress = useMutation({
    mutationFn: (addressId: string) => {
      console.log(
        "updateCartShippingAddress - Cart ID:",
        cartId,
        "Address ID:",
        addressId
      )

      if (!cartId || cartId === "undefined") {
        console.error("updateCartShippingAddress - Invalid cart ID:", cartId)
        throw new Error("Invalid cart ID provided to updateCartShippingAddress")
      }

      return api.cart.updateCartById(cartId, {
        shippingAddressId: addressId,
      })
    },
    onSuccess: (response) => {
      console.log("updateCartShippingAddress - Success response:", response)
      toast.success("Shipping address updated successfully.")
      queryClient.invalidateQueries({ queryKey: ["cart"] })
    },
    onError: (error) => {
      console.error("updateCartShippingAddress - Error:", error)
      toast.error("Failed to update shipping address.")
    },
  })

  return { deleteAddress, updateCartShippingAddress }
}
