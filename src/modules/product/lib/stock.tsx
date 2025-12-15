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

export const useOutOfStockForCart = (variant: IProductVariant | undefined) => {
  if (!variant) return true

  // For cart display, we don't want to show "out of stock" for the item that's already in the cart
  // unless there's truly no inventory left
  const isOutOfStock =
    variant.inventoryQuantity === null || variant.inventoryQuantity <= 0

  return isOutOfStock
}

export const useIsCartItemsInStock = () => {
  const { cart } = useCartManager()

  // Early return if no cart or line items
  if (!cart?.lineItems?.length) return true

  // Use for...of loop which is more performant than Array.every() for early exits
  for (const item of cart.lineItems) {
    const inventory = item?.productVariant?.inventoryQuantity
    if (inventory === null || inventory === undefined || inventory <= 0 || inventory < item.quantity) {
      return false
    }
  }

  return true
}
