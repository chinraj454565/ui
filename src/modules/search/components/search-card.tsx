import { useSession } from "@/modules/auth/queries/use-session"
import { useAuthModalStore } from "@/modules/auth/store"
import { useCartManager } from "@/modules/cart/queries/use-cart-manager"
import ProductImage from "@/modules/product/components/product-image"
import { IProduct, IProductVariant } from "@/modules/types/product"
import { useAddToWishList } from "@/modules/wish-list/mutations/use-add-to-wish-list"
import { useRemoveFromWishList } from "@/modules/wish-list/mutations/use-remove-from-wish-list"
import { useIsProductInWishList } from "@/modules/wish-list/queries/use-is-product-in-wish-list"
import { ActionIcon, Button, Rating } from "@mantine/core"
import Link from "next/link"
import { useRouter } from "next/navigation"
import type { FC } from "react"
import { useEffect, useState } from "react"
import { HiHeart, HiOutlineHeart } from "react-icons/hi2"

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

  const { data: isProductInWishList } = useIsProductInWishList(
    product?.variants[0]?.id
  )

  const { mutate: addToWishList, isPending: isAddingToWishList } =
    useAddToWishList()

  const { mutate: removeFromWishList, isPending: isRemovingFromWishList } =
    useRemoveFromWishList()

  useEffect(() => {
    if (isAdded) {
      const timer = setTimeout(() => {
        setIsAdded(false)
      }, 1000)
      return () => clearTimeout(timer)
    }
  }, [isAdded])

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

  const isVariantOutOfStock = (variant: IProductVariant) => {
    const variantInCart = cart?.lineItems?.find(
      (item) => item.variantId === variant.id
    )
    return (
      variant.inventoryQuantity <= 0 ||
      (variantInCart && variantInCart.quantity >= variant.inventoryQuantity)
    )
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
  }

  const isSingleVariantOutOfStock =
    product.variants.length === 1 && isVariantOutOfStock(product.variants[0])
  const areAllVariantsOutOfStock = product.variants.every(isVariantOutOfStock)

  return (
    <div className='group relative'>
      <div className='relative h-[316.66px]'>
        <Link href={`/product/${product?.handle}`}>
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
        <div className='absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-4'>
          {product.variants.length === 1 ? (
            <Button
              color={
                isAdded ? "gray" : isSingleVariantOutOfStock ? "gray" : "pink"
              }
              variant={isAdded ? "subtle" : "filled"}
              className='w-[90%] mx-auto'
              onClick={() =>
                !isAdded &&
                !isSingleVariantOutOfStock &&
                handleAddToCart(product.variants[0])
              }
              disabled={isSingleVariantOutOfStock}
            >
              {isAdded
                ? "Added"
                : isSingleVariantOutOfStock
                ? "Out of Stock"
                : "Add to Cart"}
            </Button>
          ) : (
            <Button
              color='pink'
              className='w-[90%] mx-auto'
              onClick={() => setShowVariants(true)}
              disabled={areAllVariantsOutOfStock}
            >
              {areAllVariantsOutOfStock ? "Out of Stock" : "Preview Variants"}
            </Button>
          )}
        </div>

        {/* Variants overlay */}
        {showVariants && (
          <div className='absolute inset-0 bg-white p-4 z-20'>
            <div className='flex justify-end'>
              <Button
                variant='subtle'
                color='gray'
                size='xs'
                onClick={() => setShowVariants(false)}
              >
                ✕
              </Button>
            </div>
            <div className='space-y-2 mt-2 max-h-[250px] overflow-y-auto'>
              {product.variants.map((variant) => {
                const isOutOfStock = isVariantOutOfStock(variant)
                return (
                  <Button
                    key={variant.id}
                    variant={isAdded ? "subtle" : "light"}
                    color={isAdded ? "gray" : isOutOfStock ? "gray" : "pink"}
                    fullWidth
                    onClick={() =>
                      !isAdded && !isOutOfStock && handleAddToCart(variant)
                    }
                    disabled={isOutOfStock}
                  >
                    {isAdded
                      ? "Added"
                      : isOutOfStock
                      ? "Out of Stock"
                      : `${variant.title} - Rs. ${Math.floor(
                          variant.currentPrice || 0
                        )}`}
                  </Button>
                )
              })}
            </div>
          </div>
        )}
      </div>
      <Link href={`/product/${product?.handle}`}>
        <p className='text-sm group-hover:underline font-semibold'>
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
          {product?.variants.length === 1 ? (
            <>
              <p className='font-bold'>
                Rs. {Math.floor(product?.variants[0]?.currentPrice || 0)}
              </p>
              {product?.variants[0]?.currentPrice !==
                product?.variants[0]?.originalPrice &&
                product?.variants[0]?.originalPrice && (
                  <p className='text-gray-500 line-through'>
                    Rs. {Math.floor(product?.variants[0]?.originalPrice)}
                  </p>
                )}
            </>
          ) : (
            <p className='font-bold'>
              Rs.{" "}
              {Math.floor(
                Math.min(...product?.variants?.map((v) => v?.currentPrice || 0))
              )}{" "}
              - Rs.{" "}
              {Math.floor(
                Math.max(...product?.variants?.map((v) => v?.currentPrice || 0))
              )}
            </p>
          )}
        </div>
      </Link>
    </div>
  )
}

export default SearchCard
