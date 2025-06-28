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
  addAllItemToCart: (dto: AddItemToCartDto) => Promise<void>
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
  addAllItemToCart: async () => {},
  applyCoupon: async () => {},
  removeCoupon: async () => {},
  removeItem: async () => {},
  updateItemQuantity: async () => {},
  applyRewardPoints: async () => {},
  updateRewardPoints: async () => {},
  removeRewardPoints: async () => {},
})

export const CartProvider = ({
  children,
  cartId,
}: {
  children: React.ReactNode
  cartId?: string
}) => {
  const { isAuthenticated, isLoading: isLoadingSession } = useSession()
  const {
    data: cart,
    isLoading,
    localStorageCartId,
    setLocalStorageCartId,
    refetch: refetchCart,
  } = useFetchCart(cartId)

  const {
    addItemMutation,
    addAllItemMutation,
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
        .catch((error) => {
          console.error("Cart sync error:", error)
          // Even if sync fails, try to refetch the cart
          refetchCart()
        })
    }
  }, [
    isAuthenticated,
    isLoadingSession,
    localStorageCartId,
    setLocalStorageCartId,
    refetchCart,
  ])

  // Ensure we always have a valid cart for authenticated users
  useEffect(() => {
    if (isAuthenticated && !isLoadingSession && !cart?.data) {
      // If we don't have a cart, try to fetch it
      refetchCart()
    }
  }, [isAuthenticated, isLoadingSession, cart?.data, refetchCart])

  const addItemToCart = useCallback(
    async (dto: AddItemToCartDto) => {
      try {
        const result = await addItemMutation.mutateAsync(dto)

        // Store cart ID in localStorage for guest users
        if (result?.data?.cartId && !isAuthenticated) {
          setLocalStorageCartId(result.data.cartId)
        }

        // Always refetch the cart after adding an item to ensure UI is updated
        refetchCart()
      } catch (error) {
        console.error("Error adding item to cart:", error)
        // If there was an error, try to refetch the cart to ensure UI is in sync
        refetchCart()
        throw error
      }
    },
    [addItemMutation, isAuthenticated, setLocalStorageCartId, refetchCart]
  )

  const addAllItemToCart = useCallback(
    async (dto: AddItemToCartDto) => {
      try {
        const result = await addAllItemMutation.mutateAsync(dto)

        // Store cart ID in localStorage for guest users
        if (result?.data?.cartId && !isAuthenticated) {
          setLocalStorageCartId(result.data.cartId)
        }

        // Always refetch the cart after adding an item to ensure UI is updated
        refetchCart()
      } catch (error) {
        console.error("Error adding item to cart:", error)
        // If there was an error, try to refetch the cart to ensure UI is in sync
        refetchCart()
        throw error
      }
    },
    [addAllItemMutation, isAuthenticated, setLocalStorageCartId, refetchCart]
  )

  const applyCoupon = useCallback(
    async (dto: { cartId: string; code: string }) => {
      try {
        await applyCouponMutation.mutateAsync(dto)
        refetchCart()
      } catch (error) {
        console.error("Error applying coupon:", error)
        refetchCart()
        throw error
      }
    },
    [applyCouponMutation, refetchCart]
  )

  const removeCoupon = useCallback(async () => {
    try {
      await removeCouponMutation.mutateAsync()
      refetchCart()
    } catch (error) {
      console.error("Error removing coupon:", error)
      refetchCart()
      throw error
    }
  }, [removeCouponMutation, refetchCart])

  const removeItem = useCallback(
    async (dto: { cartId: string; itemId: string }) => {
      try {
        await removeItemMutation.mutateAsync(dto)
        refetchCart()
      } catch (error) {
        console.error("Error removing item:", error)
        refetchCart()
        throw error
      }
    },
    [removeItemMutation, refetchCart]
  )

  const updateItemQuantity = useCallback(
    async (dto: { cartId: string; itemId: string; quantity: number }) => {
      try {
        await updateItemQuantityMutation.mutateAsync(dto)
        refetchCart()
      } catch (error) {
        console.error("Error updating item quantity:", error)
        refetchCart()
        throw error
      }
    },
    [updateItemQuantityMutation, refetchCart]
  )

  const applyRewardPoints = useCallback(
    async (dto: { cartId: string; points: number }) => {
      try {
        await applyRewardPointsMutation.mutateAsync(dto)
        refetchCart()
      } catch (error) {
        console.error("Error applying reward points:", error)
        refetchCart()
        throw error
      }
    },
    [applyRewardPointsMutation, refetchCart]
  )

  const updateRewardPoints = useCallback(
    async (dto: { cartId: string; points: number }) => {
      try {
        await updateRewardPointsMutation.mutateAsync(dto)
        refetchCart()
      } catch (error) {
        console.error("Error updating reward points:", error)
        refetchCart()
        throw error
      }
    },
    [updateRewardPointsMutation, refetchCart]
  )

  const removeRewardPoints = useCallback(async () => {
    try {
      await removeRewardPointsMutation.mutateAsync()
      refetchCart()
    } catch (error) {
      console.error("Error removing reward points:", error)
      refetchCart()
      throw error
    }
  }, [removeRewardPointsMutation, refetchCart])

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
        addAllItemToCart,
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
  return { ...context }
}
