import { useSession } from "@/modules/auth/queries/use-session"
import { useAuthModalStore } from "@/modules/auth/store"
import { useCartManager } from "@/modules/cart/queries/use-cart-manager"
import ProductImage from "@/modules/product/components/product-image"
import { IProduct, IProductVariant } from "@/modules/types/product"
import { useAddToWishList } from "@/modules/wish-list/mutations/use-add-to-wish-list"
import { useRemoveFromWishList } from "@/modules/wish-list/mutations/use-remove-from-wish-list"
import { useIsProductInWishList } from "@/modules/wish-list/queries/use-is-product-in-wish-list"
import { ActionIcon, Badge, Button, Rating, Text } from "@mantine/core"
import Link from "next/link"
import { useRouter } from "next/navigation"
import type { FC } from "react"
import { useCallback, useEffect, useMemo, useState } from "react"
import { HiHeart, HiOutlineHeart } from "react-icons/hi2"

const calculateDiscount = (
  currentPrice?: number,
  originalPrice?: number
): number | null => {
  if (!currentPrice || !originalPrice || currentPrice >= originalPrice)
    return null
  return Math.round(((originalPrice - currentPrice) / originalPrice) * 100)
}

interface SearchCardProps {
  product: IProduct
}

const SearchCard: FC<SearchCardProps> = ({ product }) => {
  const router = useRouter()
  const { isAuthenticated } = useSession()
  const { setCurrentView } = useAuthModalStore()
  const { addItemToCart, cart } = useCartManager()
  const [showVariants, setShowVariants] = useState(false)
  const [isAdded, setIsAdded] = useState(false)
  const [selectedVariantId, setSelectedVariantId] = useState<string | null>(
    null
  )

  const { data: isProductInWishList } = useIsProductInWishList(
    product?.variants[0]?.id
  )

  const { mutate: addToWishList, isPending: isAddingToWishList } =
    useAddToWishList()

  const { mutate: removeFromWishList, isPending: isRemovingFromWishList } =
    useRemoveFromWishList()

  const firstVariant = useMemo(() => product.variants[0], [product.variants])
  const discountPercentage = useMemo(
    () =>
      calculateDiscount(
        firstVariant?.currentPrice,
        firstVariant?.originalPrice
      ),
    [firstVariant?.currentPrice, firstVariant?.originalPrice]
  )

  const priceRange = useMemo(() => {
    if (product.variants.length === 1) return null
    const prices = product.variants.map((v) => v.currentPrice || 0)
    return {
      min: Math.floor(Math.min(...prices)),
      max: Math.floor(Math.max(...prices)),
    }
  }, [product.variants])

  useEffect(() => {
    if (isAdded) {
      const timer = setTimeout(() => {
        setIsAdded(false)
      }, 1000)
      return () => clearTimeout(timer)
    }
  }, [isAdded])

  const isVariantOutOfStock = useCallback(
    (variant: IProductVariant) => {
      const variantInCart = cart?.lineItems?.find(
        (item) => item.variantId === variant.id
      )
      return (
        variant.inventoryQuantity <= 0 ||
        (variantInCart && variantInCart.quantity >= variant.inventoryQuantity)
      )
    },
    [cart]
  )

  useEffect(() => {
    if (showVariants) {
      const firstAvailableVariant = product.variants.find(
        (v) => !isVariantOutOfStock(v)
      )
      setSelectedVariantId(firstAvailableVariant?.id || null)
    }
  }, [showVariants, product.variants, isVariantOutOfStock])

  const handleHeartClick = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (!isAuthenticated) {
      setCurrentView("sign-in-email")
      return
    }
    if (isProductInWishList) {
      removeFromWishList(product?.variants[0]?.id)
    } else {
      addToWishList(product?.variants[0]?.id)
    }
  }

  const handleAddToCart = (variant: IProductVariant) => {
    if (!isAuthenticated) {
      setCurrentView("sign-in-email")
      return
    }

    if (isVariantOutOfStock(variant)) return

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
    setShowVariants(false)
    setIsAdded(true)
    setSelectedVariantId(null)
  }

  const isSingleVariantOutOfStock =
    product.variants.length === 1 && isVariantOutOfStock(product.variants[0])
  const areAllVariantsOutOfStock = product.variants.every(isVariantOutOfStock)

  return (
    <div className='group relative'>
      {discountPercentage && (
        <Badge
          className='absolute top-2 left-2 z-10'
          color='pink'
          variant='filled'
        >
          {discountPercentage}% OFF
        </Badge>
      )}

      {/* Variants overlay */}
      {showVariants && (
        <div className='absolute inset-0 bg-white z-20 rounded-lg shadow-sm border'>
          <div className='h-full flex flex-col'>
            <div className='p-4 flex-1'>
              <div className='flex justify-between items-center mb-4'>
                <h3 className='font-medium text-sm'>{product.title}</h3>
                <Button
                  variant='subtle'
                  color='gray'
                  size='xs'
                  onClick={() => {
                    setShowVariants(false)
                    setSelectedVariantId(null)
                  }}
                >
                  ✕
                </Button>
              </div>
              <div className='h-[calc(100%-80px)] overflow-y-auto'>
                <div className='grid grid-cols-3 gap-2'>
                  {product.variants.map((variant) => {
                    const isOutOfStock = isVariantOutOfStock(variant)
                    const isSelected = selectedVariantId === variant.id
                    return (
                      <div key={variant.id} className='relative'>
                        <button
                          onClick={() => {
                            if (!isOutOfStock && !isAdded) {
                              setSelectedVariantId(
                                isSelected ? null : variant.id
                              )
                            }
                          }}
                          disabled={isOutOfStock || isAdded}
                          className={`w-full aspect-square relative rounded-md overflow-hidden border transition-all ${
                            isOutOfStock
                              ? "opacity-50 cursor-not-allowed border-gray-200"
                              : isAdded
                              ? "border-gray-400"
                              : isSelected
                              ? "border-2 border-pink-500"
                              : "border-gray-200 hover:border-gray-300"
                          }`}
                        >
                          <ProductImage
                            product={{
                              ...product,
                              images: [
                                variant.thumbnail ||
                                  variant.images?.[0]?.image ||
                                  product.thumbnail ||
                                  product.images[0],
                              ],
                            }}
                            alt={variant.title}
                            width={100}
                            height={100}
                            className='w-full h-full object-cover'
                          />
                          {(isOutOfStock || isAdded) && (
                            <div className='absolute inset-0 flex items-center justify-center bg-white/80'>
                              <p className='text-xs font-medium text-gray-600'>
                                {isAdded ? "Added" : "Out of Stock"}
                              </p>
                            </div>
                          )}
                        </button>
                        <p className='text-xs mt-1 line-clamp-2 font-medium text-center truncate'>
                          {variant.title}
                        </p>
                        {/* <Text
                          className='line-clamp-2 text-xs font-light text-white'
                          style={{ width: 140 }}
                        >
                          {variant.title}
                        </Text> */}
                        <p className='text-xs text-center text-gray-600'>
                          Rs. {Math.floor(variant.currentPrice || 0)}
                        </p>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
            <div className='border-t flex overflow-hidden'>
              <Button
                variant='light'
                color='gray'
                fullWidth
                size='xs'
                className='rounded-none text-xs font-medium'
                onClick={() => {
                  setShowVariants(false)
                  setSelectedVariantId(null)
                }}
              >
                Cancel
              </Button>
              <Button
                color='pink'
                fullWidth
                size='xs'
                className='rounded-none text-xs font-medium'
                onClick={() =>
                  selectedVariantId &&
                  handleAddToCart(
                    product.variants.find((v) => v.id === selectedVariantId)!
                  )
                }
                disabled={Boolean(
                  !selectedVariantId ||
                    isAdded ||
                    (selectedVariantId &&
                      isVariantOutOfStock(
                        product.variants.find(
                          (v) => v.id === selectedVariantId
                        )!
                      ))
                )}
              >
                {isAdded ? "Added" : "Add to Cart"}
              </Button>
            </div>
          </div>
        </div>
      )}

      <div className='relative h-[316.66px]'>
        <Link href={`/product/${product?.handle} `} target='_blank'>
          <ProductImage
            className='w-full h-full'
            product={product}
            alt={product?.title as string}
            width={238}
            height={318}
          />
        </Link>

        <ActionIcon
          variant='subtle'
          radius='xl'
          loading={isAddingToWishList || isRemovingFromWishList}
          onClick={handleHeartClick}
          className='absolute top-2 right-2 z-10'
        >
          {isProductInWishList ? <HiHeart /> : <HiOutlineHeart />}
        </ActionIcon>

        {/* Hover overlay */}
        {product.variants.length === 1 ? (
          isSingleVariantOutOfStock ? (
            <Link
              className='absolute inset-0 flex items-end justify-center pb-4'
              target='_blank'
              href={`/product/${product?.handle}`}
            >
              <Button
                color='gray'
                variant='light'
                className='w-[90%] mx-auto'
                disabled
              >
                Out of Stock
              </Button>
            </Link>
          ) : (
            <div className='absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none flex items-end justify-center pb-4'>
              <Button
                color={isAdded ? "gray" : "pink"}
                variant={isAdded ? "subtle" : "filled"}
                className='w-[90%] mx-auto pointer-events-auto'
                onClick={(e) => {
                  e.preventDefault()
                  e.stopPropagation()
                  if (!isAdded) handleAddToCart(product.variants[0])
                }}
              >
                {isAdded ? "Added" : "Add to Cart"}
              </Button>
            </div>
          )
        ) : areAllVariantsOutOfStock ? (
          <Link
            className='absolute inset-0 flex items-end justify-center pb-4'
            target='_blank'
            href={`/product/${product?.handle}`}
          >
            <Button
              color='gray'
              variant='light'
              className='w-[90%] mx-auto'
              disabled
            >
              Out of Stock
            </Button>
          </Link>
        ) : (
          <div className='absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-4 pointer-events-none'>
            <Button
              color='pink'
              className='w-[90%] mx-auto pointer-events-auto'
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                setShowVariants(true)
              }}
            >
              Preview Variants
            </Button>
          </div>
        )}
      </div>

      <Link target='_blank' href={`/product/${product?.handle}`}>
        <p
          className='text-sm group-hover:underline font-semibold line-clamp-2 leading-snug h-[40px]'
          style={{ margin: "12px 0 10px 0" }}
        >
          {product?.title}
        </p>
        <p className='text-sm'>{product?.variants?.length} variants</p>
        <div className='flex items-center gap-1'>
          <Rating
            readOnly
            size='xs'
            color='pink'
            value={Number(product?.averageRating || 0)}
            fractions={2}
          />
          <p className='text-xs font-semibold'>
            {product?.averageRating?.toFixed(1)}
          </p>
        </div>
        <div className='flex items-center gap-2'>
          {!priceRange ? (
            <>
              <p className='font-bold'>
                Rs. {Math.floor(firstVariant?.currentPrice || 0)}
              </p>
              {discountPercentage && firstVariant?.originalPrice && (
                <p className='text-gray-500 line-through'>
                  Rs. {Math.floor(firstVariant.originalPrice)}
                </p>
              )}
            </>
          ) : (
            <p className='font-bold'>
              Rs. {priceRange.min} - Rs. {priceRange.max}
            </p>
          )}
        </div>
      </Link>
    </div>
  )
}

export default SearchCard
