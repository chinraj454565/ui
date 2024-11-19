import { api } from "@/api"
import { useSession } from "@/modules/auth/queries/use-session"
import { ICart } from "@/modules/types/cart"
import { createContext, useCallback, useContext, useEffect } from "react"
import { toast } from "react-toastify"
import { useCartMutations } from "../mutations/use-cart-mutations"
import { useFetchCart } from "../queries/use-fetch-cart"
import { AddItemToCartDto } from "../schema/add-item-to-cart.schema"

type CartContextType = {
  cart: ICart | null
  isLoading: boolean
  addItemToCart: (dto: AddItemToCartDto) => Promise<void>
  applyCoupon: (dto: { cartId: string; code: string }) => Promise<void>
  removeCoupon: () => Promise<void>
  removeItem: (dto: { cartId: string; itemId: string }) => Promise<void>
  updateItemQuantity: (dto: {
    cartId: string
    itemId: string
    quantity: number
  }) => Promise<void>
  applyRewardPoints: (dto: { cartId: string; points: number }) => Promise<void>
  updateRewardPoints: (dto: { cartId: string; points: number }) => Promise<void>
  removeRewardPoints: () => Promise<void>
}

export const CartContext = createContext<CartContextType>({
  cart: null,
  isLoading: false,
  addItemToCart: async () => {},
  applyCoupon: async () => {},
  removeCoupon: async () => {},
  removeItem: async () => {},
  updateItemQuantity: async () => {},
  applyRewardPoints: async () => {},
  updateRewardPoints: async () => {},
  removeRewardPoints: async () => {},
})

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated, isLoading: isLoadingSession } = useSession()
  const {
    data: cart,
    isLoading,
    localStorageCartId,
    setLocalStorageCartId,
    refetch: refetchCart,
  } = useFetchCart()

  const {
    addItemMutation,
    applyCouponMutation,
    removeCouponMutation,
    removeItemMutation,
    updateItemQuantityMutation,
    applyRewardPointsMutation,
    updateRewardPointsMutation,
    removeRewardPointsMutation,
  } = useCartMutations(cart?.data?.id || localStorageCartId)

  // Handle cart sync on login
  useEffect(() => {
    if (
      isAuthenticated &&
      !isLoadingSession &&
      localStorageCartId &&
      localStorageCartId !== "undefined"
    ) {
      api.cart
        .syncCartWithLocalStorage(localStorageCartId)
        .then(() => {
          setLocalStorageCartId("")
          refetchCart()
          toast.success("Cart synchronized successfully")
        })
        .catch(() => {
          toast.error("Failed to synchronize cart")
        })
    }
  }, [
    isAuthenticated,
    isLoadingSession,
    localStorageCartId,
    setLocalStorageCartId,
    refetchCart,
  ])

  const addItemToCart = useCallback(
    async (dto: AddItemToCartDto) => {
      const result = await addItemMutation.mutateAsync(dto)

      // Store cart ID in localStorage for guest users
      if (result?.data?.cartId && !isAuthenticated) {
        setLocalStorageCartId(result.data.cartId)
      }
    },
    [addItemMutation, isAuthenticated, setLocalStorageCartId]
  )

  const applyCoupon = useCallback(
    async (dto: { cartId: string; code: string }) => {
      await applyCouponMutation.mutateAsync(dto)
    },
    [applyCouponMutation]
  )

  const removeCoupon = useCallback(async () => {
    await removeCouponMutation.mutateAsync()
  }, [removeCouponMutation])

  const removeItem = useCallback(
    async (dto: { cartId: string; itemId: string }) => {
      await removeItemMutation.mutateAsync(dto)
    },
    [removeItemMutation]
  )

  const updateItemQuantity = useCallback(
    async (dto: { cartId: string; itemId: string; quantity: number }) => {
      await updateItemQuantityMutation.mutateAsync(dto)
    },
    [updateItemQuantityMutation]
  )

  const applyRewardPoints = useCallback(
    async (dto: { cartId: string; points: number }) => {
      await applyRewardPointsMutation.mutateAsync(dto)
    },
    [applyRewardPointsMutation]
  )

  const updateRewardPoints = useCallback(
    async (dto: { cartId: string; points: number }) => {
      await updateRewardPointsMutation.mutateAsync(dto)
    },
    [updateRewardPointsMutation]
  )

  const removeRewardPoints = useCallback(async () => {
    await removeRewardPointsMutation.mutateAsync()
  }, [removeRewardPointsMutation])

  return (
    <CartContext.Provider
      value={{
        cart: cart?.data || {
          id: "",
          lineItems: [],
          cartDiscounts: [],
          rewardPointValue: 0,
          discountTotal: 0,
          totalItems: 0,
          total: 0,
          customerId: "",
          shippingMethods: [],
          shippingTotal: 0,
          rawDiscountTotal: 0,
          createdAt: new Date(),
          updatedAt: new Date(),
          type: "",
          itemTaxTotal: 0,
          shippingTaxTotal: 0,
          taxTotal: 0,
          refundedTotal: 0,
          subtotal: 0,
          refundableAmount: 0,
          paymentMethod: null,
          rewardPointsApplied: 0,
        },
        isLoading,
        addItemToCart,
        applyCoupon,
        removeCoupon,
        removeItem,
        updateItemQuantity,
        applyRewardPoints,
        updateRewardPoints,
        removeRewardPoints,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error("useCart must be used within CartProvider")
  }
  return context
}
