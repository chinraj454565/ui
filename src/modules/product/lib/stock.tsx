import { useCartManager } from "@/modules/cart/queries/use-cart-manager"
import { IProductVariant } from "@/modules/types/product"

export const useOutOfStock = (variant: IProductVariant | undefined) => {
  const { cart } = useCartManager()

  if (!variant) return true

  const cartItemQuantity =
    cart?.lineItems?.find((item) => item?.variantId === variant?.id)
      ?.quantity ?? 0

  const isOutOfStock =
    variant.inventoryQuantity === null ||
    variant.inventoryQuantity <= 0 ||
    cartItemQuantity >= variant.inventoryQuantity

  return isOutOfStock
}

export const useIsCartItemsInStock = () => {
  const { cart } = useCartManager()

  // Early return if no cart or line items
  if (!cart?.lineItems?.length) return true

  // Use for...of loop which is more performant than Array.every() for early exits
  for (const item of cart.lineItems) {
    const inventory = item?.productVariant?.inventoryQuantity
    if (!inventory || inventory < item.quantity) {
      return false
    }
  }

  return true
}
