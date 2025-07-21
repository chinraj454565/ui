import { cn } from "@/libs/cn"
import { useSession } from "@/modules/auth/queries/use-session"
import { useAuthModalStore } from "@/modules/auth/store"
import { IProduct } from "@/modules/types/product"
import { useAddToWishList } from "@/modules/wish-list/mutations/use-add-to-wish-list"
import { useRemoveFromWishList } from "@/modules/wish-list/mutations/use-remove-from-wish-list"
import { useIsProductInWishList } from "@/modules/wish-list/queries/use-is-product-in-wish-list"
import { ActionIcon } from "@mantine/core"
import { FC } from "react"
import { HiHeart, HiOutlineHeart } from "react-icons/hi2"

interface WishlistButtonProps {
  product: IProduct
  className?: string
}

const WishlistButton: FC<WishlistButtonProps> = ({ product, className }) => {
  const { data: isProductInWishList } = useIsProductInWishList(
    product?.variants[0]?.id
  )

  const { isAuthenticated } = useSession()
  const { setCurrentView } = useAuthModalStore()

  const { mutate: addToWishList, isPending: isAddingToWishList } =
    useAddToWishList()

  const { mutate: removeFromWishList, isPending: isRemovingFromWishList } =
    useRemoveFromWishList()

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
  return (
    <ActionIcon
      variant='light'
      radius='xl'
      loading={isAddingToWishList || isRemovingFromWishList}
      onClick={handleHeartClick}
      className={cn(`absolute bg-white shadow top-2 right-2`, className)}
    >
      {isProductInWishList ? (
        <HiHeart className='text-pink-500 text-base' />
      ) : (
        <HiOutlineHeart className='text-black text-base' />
      )}
    </ActionIcon>
  )
}

export default WishlistButton
