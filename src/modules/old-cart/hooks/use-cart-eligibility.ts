import { useCart } from "../providers/CartProvider"

export const useCartEligibility = () => {
  const { cart } = useCart()

  const isEligibleForCheckout = () => {
    if (!cart) return false

    // Check if cart has items
    if (!cart.lineItems || cart.lineItems.length === 0) return false

    // Allow checkout even when total is 0 (covered by reward points/coupons)
    // Only prevent checkout if total is negative
    if (cart.total < 0) return false

    return true
  }

  return {
    isEligibleForCheckout: isEligibleForCheckout(),
  }
}
