import { cn } from "@/libs/cn"
import { useSession } from "@/modules/auth/queries/use-session"
import { useAuthModalStore } from "@/modules/auth/store"
import { IProduct, IProductVariant } from "@/modules/types/skinAnalysis"
import { useAddToWishList } from "@/modules/wish-list/mutations/use-add-to-wish-list"
import { useRemoveFromWishList } from "@/modules/wish-list/mutations/use-remove-from-wish-list"
import { useIsProductInWishList } from "@/modules/wish-list/queries/use-is-product-in-wish-list"
import {
  ActionIcon,
  Badge,
  Button,
  Group,
  Rating,
  Space,
  Text,
  Tooltip,
} from "@mantine/core"
import Link from "next/link"
import type { FC } from "react"
import { useCallback, useEffect, useMemo, useState } from "react"
import { HiHeart, HiMinus, HiOutlineHeart, HiPlus } from "react-icons/hi2"
import ProductImage from "./product-image"
import { useCartManager } from "../queries/use-cart-manager"
import { useCart } from "@/modules/cart/providers/CartProvider"

const calculateDiscount = (
  currentPrice?: number,
  originalPrice?: number
): number | null => {
  if (!currentPrice || !originalPrice || currentPrice >= originalPrice)
    return null
  return Math.round(((originalPrice - currentPrice) / originalPrice) * 100)
}

interface RecommandedProductCartProps {
  product: IProduct
  variant: IProductVariant
  remarks?: string
}
const RecommandedProductCart: FC<RecommandedProductCartProps> = ({
  product,
  variant,
  remarks,
}) => {
  const { isAuthenticated } = useSession()
  const { setCurrentView } = useAuthModalStore()
  const { addItemToCart, updateItemQuantity, removeItem, cart } =
    useCart()
  const [isAdded, setIsAdded] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const { data: isProductInWishList } = useIsProductInWishList(variant.id)

  const { mutate: addToWishList, isPending: isAddingToWishList } =
    useAddToWishList()

  const { mutate: removeFromWishList, isPending: isRemovingFromWishList } =
    useRemoveFromWishList()

  const discountPercentage = useMemo(
    () => calculateDiscount(variant?.currentPrice, variant?.actualPrice),
    [variant?.currentPrice, variant?.actualPrice]
  )

  const getVariantCartItem = useCallback(
    (variant: IProductVariant) => {
      return (
        cart?.lineItems?.find((item: any) => item.variantId === variant.id) ||
        null
      )
    },
    [cart]
  )

  const getVariantCartQuantity = useCallback(
    (variant: IProductVariant) => {
      const cartItem = getVariantCartItem(variant)
      return cartItem ? cartItem.quantity : 0
    },
    [getVariantCartItem]
  )

  const isVariantOutOfStock = useCallback(
    (variant: IProductVariant) => {
      const variantInCart = getVariantCartItem(variant)
      return (
        variant.inventoryQuantity === null ||
        variant.inventoryQuantity === undefined ||
        variant.inventoryQuantity <= 0 ||
        (variantInCart && variantInCart.quantity >= variant.inventoryQuantity)
      )
    },
    [getVariantCartItem]
  )

  const handleHeartClick = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (!isAuthenticated) {
      setCurrentView("sign-in-email")
      return
    }
    if (isProductInWishList) {
      removeFromWishList(variant.id)
    } else {
      addToWishList(variant.id)
    }
  }

  const handleAddToCart = (variant: IProductVariant) => {
    if (isVariantOutOfStock(variant)) return

    setIsLoading(true)
    addItemToCart(
      {
        cartId: cart?.id || "",
        productId: product.id,
        variantId: variant.id,
        quantity: 1,
        type: "PRODUCT",
        product: product as any
      }
    )
      .then(() => {
        setIsAdded(true)
      })
      .finally(() => {
        setIsLoading(false)
      })
  }

  const handleIncreaseQuantity = (variant: IProductVariant) => {
    if (isVariantOutOfStock(variant)) return
    const cartItem = getVariantCartItem(variant)
    if (!cartItem) return
    setIsLoading(true)
    updateItemQuantity({
      cartId: cart?.id || "",
      itemId: cartItem.id,
      quantity: cartItem.quantity + 1,
      product: product as any
    }).finally(() => {
      setIsLoading(false)
    })
  }

  const handleDecreaseQuantity = (variant: IProductVariant) => {
    const cartItem = getVariantCartItem(variant)
    if (!cartItem) return
    setIsLoading(true)
    if (cartItem.quantity === 1) {
      removeItem({
        cartId: cart?.id || "",
        itemId: cartItem.id,
        product: product as any
      }).finally(() => {
        setIsLoading(false)
      })
    } else {
      updateItemQuantity({
        cartId: cart?.id || "",
        itemId: cartItem.id,
        quantity: cartItem.quantity - 1,
        product: product as any
      }).finally(() => {
        setIsLoading(false)
      })
    }
  }

  const isOutOfStock = isVariantOutOfStock(variant)

  return (
    <div className='group relative'>
      <div className='remarks-section mb-2'>
        <div className='remarks-section mb-2'>
          {remarks ? (
            <>
              <Tooltip label={remarks} withArrow>
                <div className='flex items-center cursor-pointer'>
                  <span role='img' aria-label='remark' className='text-md mr-2'>
                    Note:
                  </span>
                  <Text
                    className='text-sm text-gray-600 font-semibold line-clamp-2 overflow-hidden transition-all duration-300 hover:text-pink-500 hover:bg-gray-100 p-1 rounded-md'
                    style={{ maxWidth: "100%" }}
                  >
                    {remarks}
                  </Text>
                </div>
              </Tooltip>
            </>
          ) : (
            <Space h='xl' />
          )}
        </div>
      </div>

      <div className='relative h-[316.66px] shadow-lg rounded-md'>
        <Link href={`/product/${product?.handle}`} target='_blank'>
          <ProductImage
            className='w-full h-full object-cover'
            product={product}
            alt={product?.title as string}
            width={476}
            height={636}
          />
        </Link>
        {discountPercentage && (
          <Badge
            className='absolute top-2 left-2 z-10'
            color='#ffffff'
            style={{ color: "#068743" }}
            variant='filled'
          >
            {discountPercentage}% OFF
          </Badge>
        )}

        <ActionIcon
          variant='subtle'
          radius='xl'
          loading={isAddingToWishList || isRemovingFromWishList}
          onClick={handleHeartClick}
          className='absolute top-2 right-2 z-10'
        >
          {isProductInWishList ? <HiHeart /> : <HiOutlineHeart />}
        </ActionIcon>

        <div className='absolute inset-0 bg-black/5 transition-opacity items-end justify-center pb-4 pointer-events-none hidden lg:flex lg:opacity-0 group-hover:opacity-100'>
          {getVariantCartQuantity(variant) > 0 ? (
            <Group className='w-[90%] mx-auto pointer-events-auto bg-primary rounded-full flex justify-between items-center h-[36px]'>
              <ActionIcon
                variant='transparent'
                color='white'
                className='h-full aspect-square flex items-center justify-center'
                onClick={(e) => {
                  e.preventDefault()
                  e.stopPropagation()
                  if (!isLoading) handleDecreaseQuantity(variant)
                }}
                loading={isLoading}
                disabled={isLoading}
              >
                <HiMinus className='w-4 h-4' />
              </ActionIcon>
              <span className='text-white font-medium flex-1 text-center'>
                {getVariantCartQuantity(variant)}
              </span>
              <ActionIcon
                variant='transparent'
                color='white'
                className='h-full aspect-square flex items-center justify-center'
                onClick={(e) => {
                  e.preventDefault()
                  e.stopPropagation()
                  if (!isLoading && !isOutOfStock)
                    handleIncreaseQuantity(variant)
                }}
                loading={isLoading}
                disabled={Boolean(isLoading || isOutOfStock)}
              >
                <HiPlus className='w-4 h-4' />
              </ActionIcon>
            </Group>
          ) : (
            <Button
              color={isOutOfStock ? "gray" : "pink"}
              variant={isOutOfStock ? "light" : "filled"}
              className='w-[90%] mx-auto pointer-events-auto'
              disabled={isOutOfStock || isLoading}
              loading={isLoading}
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                if (!isLoading && !isOutOfStock) handleAddToCart(variant)
              }}
            >
              {isOutOfStock ? "Sold out" : "Add to Cart"}
            </Button>
          )}
        </div>
      </div>

      <Link href={`/product/${product?.handle}`} target='_blank'>
        <p
          className='text-sm group-hover:underline font-semibold line-clamp-2 leading-snug h-[40px]'
          style={{ margin: "12px 0 10px 0" }}
        >
          {product?.title}
        </p>
        <div className='flex items-center gap-1'>
          <Rating
            readOnly
            size='xs'
            color='pink'
            value={Number(product?.averageRating || 0)}
            fractions={2}
          />
          <p className='text-xs'>
            {product?.averageRating?.toFixed(1)} ({product?.reviewsCount || 0})
          </p>
        </div>
        <div className='flex items-center gap-2'>
          <p className='font-bold'>
            Rs. {Math.floor(variant?.currentPrice || 0)}
          </p>
          {discountPercentage && variant?.actualPrice && (
            <p className='text-gray-500 line-through'>
              Rs. {Math.floor(variant.actualPrice)}
            </p>
          )}
        </div>
      </Link>
    </div>
  )
}

export default RecommandedProductCart
