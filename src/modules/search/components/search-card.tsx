import { useSession } from "@/modules/auth/queries/use-session"
import { useAuthModalStore } from "@/modules/auth/store"
import ProductImage from "@/modules/product/components/product-image"
import { IProduct } from "@/modules/types/product"
import { useAddToWishList } from "@/modules/wish-list/mutations/use-add-to-wish-list"
import { useRemoveFromWishList } from "@/modules/wish-list/mutations/use-remove-from-wish-list"
import { useIsProductInWishList } from "@/modules/wish-list/queries/use-is-product-in-wish-list"
import { ActionIcon, Rating } from "@mantine/core"
import Link from "next/link"
import { useRouter } from "next/navigation"
import type { FC } from "react"
import { HiHeart, HiOutlineHeart } from "react-icons/hi2"

interface SearchCardProps {
  product: IProduct
}

const SearchCard: FC<SearchCardProps> = ({ product }) => {
  const router = useRouter()
  const { isAuthenticated } = useSession()
  const { setCurrentView } = useAuthModalStore()

  const { data: isProductInWishList } = useIsProductInWishList(
    product?.variants[0]?.id
  )

  const { mutate: addToWishList, isPending: isAddingToWishList } =
    useAddToWishList()

  const { mutate: removeFromWishList, isPending: isRemovingFromWishList } =
    useRemoveFromWishList()

  console.log(product)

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
    // router.push(`/wishlist?productId=${product.id}`)
  }

  return (
    <div className='group'>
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
          className='absolute top-2 right-2'
        >
          {isProductInWishList ? <HiHeart /> : <HiOutlineHeart />}
        </ActionIcon>
      </div>
      <Link href={`/product/${product?.handle}`}>
        {/* <p className='font-semibold text-xs'>{product?.productCategory?.title}</p> */}
        <p className='text-sm group-hover:underline font-semibold'>
          {product?.title}
        </p>
        <p className='text-sm'>{product?.variants?.length} variants</p>
        <div className='flex items-center gap-1'>
          <Rating
            readOnly
            size='xs'
            color='pink'
            value={product?.averageRating ?? 0}
            fractions={2}
          />
          <p className='text-xs font-semibold'>
            {product?.averageRating?.toFixed(1)}
          </p>
        </div>
        <p className='font-bold'>
          {product?.variants.length > 1
            ? `Rs. ${Math.floor(
                Math.min(...product?.variants?.map((v) => v?.currentPrice || 0))
              )} - Rs. ${Math.floor(
                Math.max(...product?.variants?.map((v) => v?.currentPrice || 0))
              )}`
            : `Rs. ${Math.floor(product?.variants[0]?.currentPrice || 0)}`}
        </p>
      </Link>
    </div>
  )
}

export default SearchCard
