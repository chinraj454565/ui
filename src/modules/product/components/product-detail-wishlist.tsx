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
}

const ProductDetailWishlist: FC<ProductDetailWishlistProps> = ({
  variantId,
}) => {
  const { isAuthenticated } = useSession()
  const { setCurrentView } = useAuthModalStore()
  const { data } = useIsProductInWishList(variantId)
  const { mutate: addToWishlist } = useAddToWishList()
  const { mutate: removeFromWishlist } = useRemoveFromWishList()
  return (
    <>
      <ActionIcon
        onClick={() => {
          if (isAuthenticated) {
            if (data) {
              removeFromWishlist(variantId)
            } else {
              addToWishlist(variantId)
            }
          } else {
            setCurrentView("sign-in-email")
          }
        }}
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
    </>
  )
}
export default ProductDetailWishlist
