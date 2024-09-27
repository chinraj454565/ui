import { api } from "@/api"
import { IApiError, IApiResponse } from "@/api/types"
import { useSession } from "@/modules/auth/queries/use-session"
import { ICart, ILineItem } from "@/modules/types/cart"
import { IProduct, IProductVariant } from "@/modules/types/product"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { AxiosResponse } from "axios"
import { useEffect, useState } from "react"
import { toast } from "react-toastify"

const LOCAL_STORAGE_CART_KEY = "guestCart"

export const useCartManager = () => {
  const { customer } = useSession()
  const queryClient = useQueryClient()
  const [isInitialized, setIsInitialized] = useState(false)
  const [cart, setCart] = useState<ICart | undefined | null>(null)
  const [isSynced, setIsSynced] = useState(false)
  const queryKey: any = customer?.id ? ["cart", customer?.id] : ["cart"]

  const { data: cartResponse, isLoading: isCartLoading } = useQuery({
    queryKey: queryKey,
    queryFn: () => api.cart.findByCustomerId(),
    enabled: !!customer,
  })

  useEffect(() => {
    if (customer?.id && cartResponse?.data?.data && !isCartLoading) {
      setCart(cartResponse?.data?.data as ICart)
    } else if (!customer?.id && !isCartLoading) {
      setCart(getGuestCart())
    }
  }, [customer, cartResponse, isCartLoading])

  const createCartMutation = useMutation({
    mutationFn: () => api.cart.create({}),
    onSuccess: (response) => {
      console.log("logs 9999 response in createCartMutation", response)
      queryClient.setQueryData(queryKey, () => {
        return {
          data: {
            data: response?.data?.data,
          },
        }
      })
    },
  })

  const deleteMutation = useMutation({
    mutationFn: (id: string) => {
      return api.cart.deleteCartItem(cart?.id as string, id)
    },
    onSuccess: (response) => {
      toast.success("Item deleted successfully")
      queryClient.setQueryData(
        queryKey,
        (oldData?: AxiosResponse<IApiResponse<ICart>>) => {
          return {
            ...oldData,
            data: {
              ...oldData?.data,
              data: response?.data?.data,
            },
          } as AxiosResponse<IApiResponse<ICart>>
        }
      )
    },
  })

  const updateCartItemQuantityMutation = useMutation({
    mutationFn: (data: { lineId: string; quantity: number }) => {
      return api.cart.updateCartItemQuantityById(
        cart?.id as string,
        data.lineId,
        data.quantity
      )
    },
    onSuccess: (response) => {
      toast.success("Item quantity updated successfully")
      queryClient.setQueryData(queryKey, () => {
        const d = {
          data: {
            data: response?.data?.data,
          },
        }
        console.log("dafter uuuuuuuuuuuuuuuuuuuu", d)
        return d
      })
    },
  })

  const addItemToCartMutation = useMutation({
    mutationFn: (data: { variantId: string; quantity: number }) =>
      api.cart.addLineItem(cart?.id as string, data),
    onSuccess: (response) => {
      toast.success("Item added to cart successfully")
      queryClient.setQueryData(
        queryKey,
        (oldData?: AxiosResponse<IApiResponse<ICart>>) => {
          return {
            ...oldData,
            data: {
              ...oldData?.data,
              data: response?.data?.data,
            },
          } as AxiosResponse<IApiResponse<ICart>>
        }
      )
    },
    onError: (error: IApiError) => {
      console.log("error", error)
      toast.error(
        error?.response?.data?.message || "Failed to add item to basket"
      )
    },
  })

  const getGuestCart = (): ICart => {
    const storedCart = localStorage.getItem(LOCAL_STORAGE_CART_KEY)
    return storedCart
      ? JSON.parse(storedCart)
      : { lineItems: [], totalItems: 0 }
  }

  const saveGuestCart = (cart: ICart) => {
    const updatedCart = calculateSubtotals(cart)

    localStorage.setItem(LOCAL_STORAGE_CART_KEY, JSON.stringify(updatedCart))
    queryClient.setQueryData(queryKey, () => {
      return updatedCart
    })
  }

  const calculateSubtotals = (cart: ICart): ICart => {
    let subtotal = 0
    let total_items = 0

    cart?.lineItems?.forEach((item: ILineItem) => {
      const itemPrice = item?.productVariant?.price?.d[0]
      if (itemPrice) {
        subtotal += itemPrice * item.quantity
      }
      total_items += item.quantity
    })

    return {
      ...cart,
      subtotal,
      total: subtotal,
      total_items,
    }
  }

  const updateCartItemQuantity = async (lineId: string, quantity: number) => {
    if (customer) {
      await updateCartItemQuantityMutation.mutateAsync({ lineId, quantity })
    } else {
      const guestCart = getGuestCart()
      const item = guestCart.lineItems.find((item) => item?.id === lineId)
      if (item) {
        item.quantity = quantity
        saveGuestCart(guestCart)
      }
      toast.success("Item quantity updated successfully")
    }
  }

  const removeCartItem = async (itemId: string) => {
    if (customer) {
      await deleteMutation.mutateAsync(itemId)
    } else {
      const guestCart = getGuestCart()
      guestCart.lineItems = guestCart.lineItems.filter(
        (item) => item?.id !== itemId
      )
      saveGuestCart(guestCart)
      toast.success("Item removed from cart successfully")
    }
  }

  const addItemToCart = async (
    variant: { selectedVariant: IProductVariant; product: IProduct } | string,
    quantity: number
  ) => {
    console.log("userrr", customer)
    console.log("variant in addd item to cart", variant)

    const variantId =
      typeof variant === "string" ? variant : variant?.selectedVariant?.id

    console.log(variantId, "variantId")
    if (customer) {
      await addItemToCartMutation.mutateAsync({
        variantId,
        quantity,
      })
    } else {
      const guestCart = getGuestCart()
      console.log("guestCart", guestCart)
      console.log("variantId", variantId)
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
        productVariant: {
          id: selectedVariant?.id ?? "",
          productId: product?.id ?? "",
          title: selectedVariant?.title ?? "",
          sku: selectedVariant?.sku ?? "",
          price: selectedVariant?.price ?? { s: 0, e: 0, d: [] },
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
          //TODO: add product variant thumbnail
          // productThumbnail: selectedVariant.productThumbnail ?? undefined,
          // productThumbnail: {
          // 	url: selectedVariant?.productThumbnail?.url ?? '',
          // 	alt: selectedVariant?.productThumbnail?.alt ?? '',
          // 	id: selectedVariant?.productThumbnail?.id ?? '',
          // 	createdAt: selectedVariant?.productThumbnail?.createdAt ?? '',
          // 	updatedAt: selectedVariant?.productThumbnail?.updatedAt ?? '',
          // },
          productThumbnail: {
            url: product?.productThumbnail?.url ?? "",
            alt: product?.productThumbnail?.alt ?? "",
            id: product?.productThumbnail?.id ?? "",
            createdAt: product?.productThumbnail?.createdAt ?? "",
            updatedAt: product?.productThumbnail?.updatedAt ?? "",
          },
          createdById: selectedVariant?.createdById ?? null,
        },
      }

      const existingItem = guestCart?.lineItems?.find(
        (item) => item?.variantId === variantId
      )

      if (existingItem) {
        existingItem.quantity += quantity
        if (existingItem.quantity > 10) {
          existingItem.quantity = 10
        }
      } else if (!existingItem) {
        if (typeof variant !== "string") {
          lineItem.quantity = quantity
        }
        guestCart?.lineItems?.push(lineItem as unknown as ILineItem)
      }
      toast.success("Item added to cart successfully")
      saveGuestCart(guestCart)
    }
  }

  useEffect(() => {
    const initializeCart = async () => {
      if (customer?.id && !isCartLoading && !cartResponse?.data?.data) {
        await createCartMutation.mutateAsync()
      }
      setIsInitialized(true)
    }

    if (!isInitialized && !isCartLoading) {
      initializeCart()
    }
  }, [customer, isCartLoading, cartResponse, isInitialized])

  useEffect(() => {
    console.log("logs 9999 syncGuestCartWithUserCart ref", isSynced)
    const syncGuestCartWithUserCart = async () => {
      console.log(
        "logs 99999 cart",
        cartResponse?.data?.data,
        "customer",
        customer
      )
      if (customer?.id && cart?.id && cartResponse?.data?.data?.id) {
        const guestCart = getGuestCart()

        const promises = guestCart?.lineItems?.map((item) => {
          return api.cart.addLineItem(cart?.id as string, {
            variantId: item?.variantId as string,
            quantity: item?.quantity,
          })
        })

        const results = await Promise.all(promises)
        const lastApiResponse = results[results?.length - 1]
        setIsSynced(true)
        queryClient.setQueryData(queryKey, () => ({
          data: {
            data: lastApiResponse?.data?.data || cartResponse?.data?.data,
          },
        }))
        localStorage.removeItem(LOCAL_STORAGE_CART_KEY)
      }
    }

    if (customer?.id && cartResponse?.data?.data?.id && !isSynced) {
      syncGuestCartWithUserCart()
    }
  }, [customer, cart, isSynced, cartResponse])

  return {
    cart,
    addItemToCart,
    updateCartItemQuantity,
    removeCartItem,
    isLoading: createCartMutation.isPending || addItemToCartMutation.isPending,
  }
}
