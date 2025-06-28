import { cn } from "@/libs/cn"
import { useSession } from "@/modules/auth/queries/use-session"
import { useAuthModalStore } from "@/modules/auth/store"
import { IProduct, IProductVariant } from "@/modules/types/skinAnalysis"
import { useAddToWishList } from "@/modules/wish-list/mutations/use-add-to-wish-list"
import { useRemoveFromWishList } from "@/modules/wish-list/mutations/use-remove-from-wish-list"
import { useIsProductInWishList } from "@/modules/wish-list/queries/use-is-product-in-wish-list"
import { ActionIcon, Badge, Button, Group, Rating } from "@mantine/core"
import Link from "next/link"
import type { FC } from "react"
import { useCallback, useEffect, useMemo, useState } from "react"
import { HiHeart, HiMinus, HiOutlineHeart, HiPlus } from "react-icons/hi2"
import ProductImage from "./product-image"
import { useCartManager } from "../queries/use-cart-manager"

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
}
const RecommandedProductCart: FC<RecommandedProductCartProps> = ({
  product,
  variant,
}) => {
  const { isAuthenticated } = useSession()
  const { setCurrentView } = useAuthModalStore()
  const { addItemToCart, updateCartItemQuantity, removeCartItem, cart } =
    useCartManager()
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

  useEffect(() => {
    if (isAdded) {
      const timer = setTimeout(() => {
        setIsAdded(false)
      }, 1000)
      return () => clearTimeout(timer)
    }
  }, [isAdded])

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
        selectedVariant: {
          ...variant,
          price: variant.currentPrice || 0,
        },
        product: { id: product.id, title: product.title },
      },
      product.id,
      1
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
    updateCartItemQuantity(cartItem.id, cartItem.quantity + 1).finally(() => {
      setIsLoading(false)
    })
  }

  const handleDecreaseQuantity = (variant: IProductVariant) => {
    const cartItem = getVariantCartItem(variant)
    if (!cartItem) return
    setIsLoading(true)
    if (cartItem.quantity === 1) {
      removeCartItem(cartItem.id).finally(() => {
        setIsLoading(false)
      })
    } else {
      updateCartItemQuantity(cartItem.id, cartItem.quantity - 1).finally(() => {
        setIsLoading(false)
      })
    }
  }

  const isOutOfStock = isVariantOutOfStock(variant)

  return (
    <div className='group relative'>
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

      <div className='relative h-[316.66px] shadow-lg'>
        <Link href={`/product/${product?.handle}`} target='_blank'>
          <ProductImage
            className='w-full h-full'
            product={product}
            alt={product?.title as string}
            width={476}
            height={636}
          />
        </Link>

        <ActionIcon
          variant='subtle'
          radius='xl'
          loading={isAddingToWishList || isRemovingFromWishList}
          onClick={handleHeartClick}
          className='absolute top-2 right-2 z-10 lg:block hidden'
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
