import { useCallback } from "react"
import { toast } from "react-toastify"
import { useCart } from "../providers/CartProvider"
import { AddItemToCartDto } from "../schema/add-item-to-cart.schema"

export const useAddToCart = () => {
  const { addItemToCart } = useCart()

  const handleAddToCart = useCallback(
    async (dto: AddItemToCartDto) => {
      try {
        await addItemToCart(dto)
        toast.success("Item added to cart")
      } catch (error) {
        toast.error("Failed to add item to cart")
      }
    },
    [addItemToCart]
  )

  return {
    handleAddToCart,
  }
}
