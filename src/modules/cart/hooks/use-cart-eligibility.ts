import { useCart } from "../providers/CartProvider"

export const useCartEligibility = () => {
  const { cart } = useCart()

  const isEligibleForCheckout = () => {
    if (!cart) return false

    // Check if cart has items
    if (!cart.lineItems || cart.lineItems.length === 0) return false

    // Check if total is valid
    if (cart.total <= 0) return false

    return true
  }

  return {
    isEligibleForCheckout: isEligibleForCheckout(),
  }
}
