import { useSession } from "@/modules/auth/queries/use-session"
import { useAuthModalStore } from "@/modules/auth/store"
import { useAddToWishList } from "@/modules/wish-list/mutations/use-add-to-wish-list"
import { useRemoveFromWishList } from "@/modules/wish-list/mutations/use-remove-from-wish-list"
import { useIsProductInWishList } from "@/modules/wish-list/queries/use-is-product-in-wish-list"
import { ActionIcon } from "@mantine/core"
import type { FC } from "react"
import { HiHeart, HiOutlineHeart } from "react-icons/hi2"

interface ProductDetailWishlistProps {
  variantId: string
  wishlistCount: number
  setWishlistCount: (count: number) => void
}

const ProductDetailWishlist: FC<ProductDetailWishlistProps> = ({
  variantId,
  wishlistCount,
  setWishlistCount,
}) => {
  const { isAuthenticated } = useSession()
  const { setCurrentView } = useAuthModalStore()
  const { data } = useIsProductInWishList(variantId)
  const { mutate: addToWishlist } = useAddToWishList()
  const { mutate: removeFromWishlist } = useRemoveFromWishList()

  const handleClick = () => {
    if (!isAuthenticated) {
      setCurrentView("sign-in-email")
      return
    }

    if (data) {
      removeFromWishlist(variantId, {
        onSuccess: () => setWishlistCount(wishlistCount - 1),
      })
    } else {
      addToWishlist(variantId, {
        onSuccess: () => setWishlistCount(wishlistCount + 1),
      })
    }
  }

  return (
    <ActionIcon
      onClick={handleClick}
      variant='subtle'
      size='lg'
      color='primary'
    >
      {data ? (
        <HiHeart className='w-7 h-7' />
      ) : (
        <HiOutlineHeart className='w-7 h-7' />
      )}
    </ActionIcon>
  )
}
export default ProductDetailWishlist
