import { api } from "@/api"
import { IApiError } from "@/api/types"
import { useSession } from "@/modules/auth/queries/use-session"
import { useAddressMutations } from "@/modules/checkout/mutations/use-address-mutations"
import { useCheckoutStore } from "@/modules/checkout/store/use-checkout-store"
import { IAddress } from "@/modules/types/address"
import { ICart, ILineItem } from "@/modules/types/cart"
import { IProduct, IProductVariant } from "@/modules/types/product"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { useCallback, useEffect, useMemo } from "react"
import { toast } from "react-toastify"
import { create } from "zustand"

const LOCAL_STORAGE_CART_KEY = "guestCart"

interface CartState {
  cart: ICart | null
  paymentMethod: string | null
  shippingAddressId: string | null
  isEligibleForCheckout: boolean
  setCart: (cart: ICart | null) => void
  setPaymentMethod: (method: string | null) => void
  setShippingAddressId: (id: string | null) => void
  updateEligibility: () => void
}

const useCartStore = create<CartState>((set) => ({
  cart: null,
  paymentMethod: null,
  shippingAddressId: null,
  isEligibleForCheckout: false,
  setCart: (cart: ICart | null) => set({ cart }),
  setPaymentMethod: (method: string | null) => set({ paymentMethod: method }),
  setShippingAddressId: (id: string | null) => set({ shippingAddressId: id }),
  updateEligibility: () =>
    set((state) => ({
      isEligibleForCheckout: !!state.paymentMethod && !!state.shippingAddressId,
    })),
}))

export const useCartManager = () => {
  const { customer } = useSession()
  const queryClient = useQueryClient()
  const {
    cart,
    setCart,
    paymentMethod,
    shippingAddressId,
    isEligibleForCheckout,
    setPaymentMethod,
    setShippingAddressId,
    updateEligibility,
  } = useCartStore()

  const queryKey = useMemo(
    () => (customer?.id ? ["cart", customer.id] : ["cart"]),
    [customer?.id]
  )

  const { data: cartResponse, isLoading: isCartLoading } = useQuery({
    queryKey,
    queryFn: () => api.cart.findByCustomerId(),
    enabled: !!customer,
  })

  const createCartMutation = useMutation({
    mutationFn: () => api.cart.create({}),
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: ["cart"],
      })
    },
  })

  const updateCartInState = useCallback(
    (updatedCart: ICart) => {
      if (customer?.id) {
        setCart(updatedCart)
      } else {
        const calculatedCart = calculateSubtotals(updatedCart)
        localStorage.setItem(
          LOCAL_STORAGE_CART_KEY,
          JSON.stringify(calculatedCart)
        )
        setCart(calculatedCart)
      }
    },
    [customer?.id, setCart]
  )

  const calculateSubtotals = useCallback((cart: ICart): ICart => {
    let subtotal = 0
    let total_items = 0

    cart?.lineItems?.forEach((item: ILineItem) => {
      const itemPrice = item?.productVariant?.currentPrice
      if (itemPrice) {
        subtotal += itemPrice * item.quantity
        total_items += item.quantity
      }
    })

    return { ...cart, subtotal, total: subtotal, totalItems: total_items }
  }, [])

  const getGuestCart = useCallback((): ICart => {
    const storedCart = localStorage.getItem(LOCAL_STORAGE_CART_KEY)
    return storedCart
      ? JSON.parse(storedCart)
      : { lineItems: [], totalItems: 0 }
  }, [])

  const deleteMutation = useMutation({
    mutationFn: (id: string) => api.cart.deleteCartItem(cart?.id as string, id),
    onSuccess: (response) => {
      toast.success("Item deleted successfully")
      updateCartInState(response?.data?.data as ICart)
    },
  })

  const updateCartItemQuantityMutation = useMutation({
    mutationFn: (data: { lineId: string; quantity: number }) =>
      api.cart.updateCartItemQuantityById(
        cart?.id as string,
        data.lineId,
        data.quantity
      ),
    onSuccess: (response) => {
      toast.success("Item quantity updated successfully")
      updateCartInState(response?.data?.data as ICart)
      queryClient.invalidateQueries({
        queryKey: ["cart"],
      })
    },
  })

  const addItemToCartMutation = useMutation({
    mutationFn: (data: {
      variantId: string
      quantity: number
      productId: string
    }) => api.cart.addLineItem(cart?.id as string, data),
    onSuccess: (response) => {
      toast.success("Item added to cart successfully")
      queryClient.invalidateQueries({
        queryKey: ["cart"],
      })
    },
    onError: (error: IApiError) => {
      toast.error(
        error?.response?.data?.message || "Failed to add item to basket"
      )
    },
  })

  const updateCartItemQuantity = useCallback(
    async (lineId: string, quantity: number) => {
      if (customer?.id) {
        await updateCartItemQuantityMutation.mutateAsync({ lineId, quantity })
      } else {
        const guestCart = getGuestCart()
        const item = guestCart.lineItems.find((item) => item?.id === lineId)
        if (item) {
          item.quantity = quantity
          updateCartInState(guestCart)
        }
        toast.success("Item quantity updated successfully")
      }
    },
    [
      customer?.id,
      updateCartItemQuantityMutation,
      getGuestCart,
      updateCartInState,
    ]
  )

  const removeCartItem = useCallback(
    async (itemId: string) => {
      if (customer?.id) {
        await deleteMutation.mutateAsync(itemId)
      } else {
        const guestCart = getGuestCart()
        guestCart.lineItems = guestCart.lineItems.filter(
          (item) => item?.id !== itemId
        )
        updateCartInState(guestCart)
        toast.success("Item removed from cart successfully")
      }
    },
    [customer?.id, deleteMutation, getGuestCart, updateCartInState]
  )

  const addItemToCart = useCallback(
    async (
      variant: { selectedVariant: IProductVariant; product: IProduct } | string,
      productId: string,
      quantity: number
    ) => {
      const variantId =
        typeof variant === "string" ? variant : variant?.selectedVariant?.id

      if (customer?.id) {
        await addItemToCartMutation.mutateAsync({
          variantId,
          quantity,
          productId,
        })
      } else {
        const guestCart = getGuestCart()
        const product = (variant as { product: IProduct })?.product
        const selectedVariant = (
          variant as { selectedVariant: IProductVariant; product: IProduct }
        )?.selectedVariant

        const lineItem: ILineItem = {
          id: `guest_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
          title: product?.title ?? "",
          cartId: "",
          variantId: selectedVariant?.id ?? "",
          quantity: quantity,
          allowDiscounts: false,
          isReturn: false,
          productId: product?.id ?? "",
          thumbnail: selectedVariant?.thumbnail ?? "",
          productThumbnail: product?.productThumbnail ?? null,
          productImages: product?.productImages ?? null,
          productHandle: product?.handle ?? null,
          productVariant: {
            id: selectedVariant?.id ?? "",
            productId: product?.id ?? "",
            title: selectedVariant?.title ?? "",
            sku: selectedVariant?.sku ?? "",
            currentPrice: selectedVariant?.currentPrice ?? 0,
            inventoryQuantity: selectedVariant?.inventoryQuantity ?? 0,
            allowBackOrder: selectedVariant?.allowBackOrder ?? false,
            manageInventory: selectedVariant?.manageInventory ?? false,
            variantRank: selectedVariant?.variantRank ?? undefined,
            inventory: selectedVariant?.inventory ?? undefined,
            metadata: selectedVariant?.metadata ?? null,
            createdAt: selectedVariant?.createdAt ?? undefined,
            updatedAt: selectedVariant?.updatedAt ?? undefined,
            thumbnail: selectedVariant?.thumbnail ?? undefined,
            images: selectedVariant?.images ?? undefined,
            optionValues: selectedVariant?.optionValues ?? undefined,
            productThumbnail: {
              url: product?.productThumbnail?.url ?? "",
              alt: product?.productThumbnail?.alt ?? "",
              id: product?.productThumbnail?.id ?? "",
              createdAt: product?.productThumbnail?.createdAt ?? "",
              updatedAt: product?.productThumbnail?.updatedAt ?? "",
            },
            createdById: selectedVariant?.createdById ?? null,
          },
          product: {
            id: product?.id ?? "",
            title: product?.title ?? "",
            handle: product?.handle ?? "",
            productThumbnail: product?.productThumbnail ?? null,
            productImages: product?.productImages ?? null,
          },
        }

        const existingItem = guestCart?.lineItems?.find(
          (item) => item?.variantId === variantId
        )

        if (existingItem) {
          existingItem.quantity = Math.min(existingItem.quantity + quantity, 10)
        } else {
          guestCart?.lineItems?.push(lineItem as unknown as ILineItem)
        }
        toast.success("Item added to cart successfully")
        updateCartInState(guestCart)
      }
    },
    [customer?.id, addItemToCartMutation, getGuestCart, updateCartInState]
  )

  const { deleteAddress, updateCartShippingAddress } = useAddressMutations(
    cart?.id || ""
  )
  const { setAddressValid, setCurrentStep } = useCheckoutStore()

  useEffect(() => {
    if (customer?.id && cartResponse?.data?.data && !isCartLoading) {
      setCart(cartResponse?.data?.data as ICart)
    } else if (!customer?.id && !isCartLoading) {
      setCart(getGuestCart())
    }
  }, [customer, cartResponse, isCartLoading, setCart, getGuestCart])

  useEffect(() => {
    const initializeCart = async () => {
      if (customer?.id && !isCartLoading && !cartResponse?.data?.data) {
        await createCartMutation.mutateAsync()
      }
    }

    if (!isCartLoading) {
      initializeCart()
    }
  }, [customer, isCartLoading, cartResponse, createCartMutation])

  useEffect(() => {
    const syncGuestCartWithUserCart = async () => {
      if (customer?.id && cart?.id && cartResponse?.data?.data?.id) {
        const guestCart = getGuestCart()

        const promises = guestCart?.lineItems?.map((item) =>
          api.cart.addLineItem(cart?.id as string, {
            variantId: item?.variantId as string,
            quantity: item?.quantity,
            productId: item?.productId as string,
          })
        )

        const results = await Promise.all(promises)
        const lastApiResponse = results[results?.length - 1]
        updateCartInState(
          lastApiResponse?.data?.data || cartResponse?.data?.data
        )
        localStorage.removeItem(LOCAL_STORAGE_CART_KEY)
      }
    }

    if (customer?.id && cartResponse?.data?.data?.id) {
      syncGuestCartWithUserCart()
    }
  }, [
    customer,
    cart,
    cartResponse,
    queryClient,
    queryKey,
    getGuestCart,
    updateCartInState,
  ])

  const handleAddressSelection = useCallback(
    (address: IAddress) => {
      setCart({
        ...cart,
        shippingAddressId: address.id,
      } as ICart)
      updateCartShippingAddress.mutate(address.id)
      setAddressValid(true)
      setCurrentStep("payment")
    },
    [updateCartShippingAddress, setAddressValid, setCurrentStep, setCart]
  )

  const removeAddress = useCallback(
    (addressId: string) => {
      deleteAddress.mutate(addressId)
    },
    [deleteAddress]
  )

  return {
    cart,
    addItemToCart,
    updateCartItemQuantity,
    removeCartItem,
    paymentMethod,
    shippingAddressId,
    isEligibleForCheckout,
    setPaymentMethod: (method: string | null) => {
      setPaymentMethod(method)
      updateEligibility()
    },
    setShippingAddressId: (id: string | null) => {
      setShippingAddressId(id)
      updateEligibility()
    },
    isLoading: createCartMutation.isPending || addItemToCartMutation.isPending,
    handleAddressSelection,
    removeAddress,
    updateCartShippingAddress,
    setAddressValid,
    setCurrentStep,
  }
}
