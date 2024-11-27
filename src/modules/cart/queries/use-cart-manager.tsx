import { api } from "@/api"
import { useSession } from "@/modules/auth/queries/use-session"
import { useActivityLog } from "@/modules/common/hooks/use-activity-log"
import { CustomerActivityEnum } from "@/modules/types/activity-log"
import { IAddress } from "@/modules/types/address"
import { IProductVariant } from "@/modules/types/product"
import { useLoaderStore } from "@/providers/loader-provider"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useCallback } from "react"
import { toast } from "react-toastify"
import { useCart } from "../providers/CartProvider"

interface VariantWithProduct {
  selectedVariant: IProductVariant & {
    price: number
  }
  product: {
    id: string
    title: string
  }
}

export const useCartManager = () => {
  const { customer } = useSession()
  const { log } = useActivityLog()
  const {
    cart,
    isLoading,
    addItemToCart,
    applyCoupon,
    removeCoupon,
    removeItem,
    updateItemQuantity,
    applyRewardPoints,
    updateRewardPoints,
    removeRewardPoints,
  } = useCart()
  const queryClient = useQueryClient()
  const { setIsLoading } = useLoaderStore()

  const handleAddToCart = useCallback(
    async (
      variant: string | VariantWithProduct,
      productId: string,
      quantity: number
    ) => {
      setIsLoading(true)
      const variantId =
        typeof variant === "string" ? variant : variant?.selectedVariant?.id

      if (typeof variant === "string") {
        await addItemToCart({
          variantId,
          quantity,
          productId,
          type: "PRODUCT",
          cartId: cart?.id,
        })
      } else {
        await addItemToCart({
          variantId: variant.selectedVariant.id,
          productId: variant.product.id,
          quantity,
          type: "PRODUCT",
          cartId: cart?.id,
          price: variant.selectedVariant.price,
          title: variant.product.title,
        })

        log({
          activity: CustomerActivityEnum.ADD_TO_CART,
          data: {
            product: variant.product?.id,
            quantity,
            productTitle: variant.product?.title,
            variantTitle: variant.selectedVariant?.title,
          },
        })
      }
      setIsLoading(false)
    },
    [addItemToCart, cart?.id, log, setIsLoading]
  )

  const handleUpdateQuantity = useCallback(
    async (lineId: string, quantity: number) => {
      if (!cart?.id) return
      await updateItemQuantity({
        cartId: cart.id,
        itemId: lineId,
        quantity,
      })
    },
    [cart?.id, updateItemQuantity]
  )

  const handleRemoveItem = useCallback(
    async (itemId: string) => {
      if (!cart?.id) return
      await removeItem({
        cartId: cart.id,
        itemId,
      })
    },
    [cart?.id, removeItem]
  )

  const handleApplyCoupon = useCallback(
    async (code: string) => {
      if (!cart?.id) return
      await applyCoupon({
        cartId: cart.id,
        code,
      })
    },
    [cart?.id, applyCoupon]
  )

  const handleRemoveCoupon = useCallback(async () => {
    if (!cart?.id) return
    await removeCoupon()
  }, [cart?.id, removeCoupon])

  const handleApplyRewardPoints = useCallback(
    async (points: number) => {
      if (!cart?.id) return
      await applyRewardPoints({
        cartId: cart.id,
        points,
      })
    },
    [cart?.id, applyRewardPoints]
  )

  const handleUpdateRewardPoints = useCallback(
    async (points: number) => {
      if (!cart?.id) return
      await updateRewardPoints({
        cartId: cart.id,
        points,
      })
    },
    [cart?.id, updateRewardPoints]
  )

  const handleRemoveRewardPoints = useCallback(async () => {
    if (!cart?.id) return
    await removeRewardPoints()
  }, [cart?.id, removeRewardPoints])

  const updateCartShippingAddress = useMutation({
    mutationFn: async ({
      addressId,
      cartId,
    }: {
      addressId: string
      cartId: string
    }) => {
      if (!cartId) return
      return api.cart.updateCartById(cartId, {
        shippingAddressId: addressId,
      })
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] })
    },
  })

  const handleAddressSelection = useCallback(
    async (address: IAddress) => {
      if (!cart?.id) return
      await updateCartShippingAddress.mutateAsync(
        {
          addressId: address.id,
          cartId: cart.id,
        },
        {
          onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["cart"] })
            toast.success("Shipping address updated")
          },
        }
      )
    },
    [cart?.id, updateCartShippingAddress, queryClient]
  )

  const removeAddress = useMutation({
    mutationFn: async (addressId: string) => {
      return api.customer.deleteAddress(addressId)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["addresses"] })
      queryClient.invalidateQueries({ queryKey: ["cart"] })
    },
  })

  return {
    cart,
    isLoading,
    addItemToCart: handleAddToCart,
    updateCartItemQuantity: handleUpdateQuantity,
    removeCartItem: handleRemoveItem,
    applyCoupon: handleApplyCoupon,
    removeCoupon: handleRemoveCoupon,
    applyRewardPoints: handleApplyRewardPoints,
    updateRewardPoints: handleUpdateRewardPoints,
    removeRewardPoints: handleRemoveRewardPoints,
    handleAddressSelection,
    removeAddress: removeAddress.mutateAsync,
    updateCartShippingAddress,
  }
}
