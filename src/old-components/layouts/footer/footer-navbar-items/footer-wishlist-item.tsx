"use client"
import ProtectedLink from "@/modules/common/components/protected-link"
import { useWishListsCount } from "@/modules/wish-list/queries/use-wish-list-count"
import { Indicator } from "@mantine/core"
import { usePathname } from "next/navigation"
import { type FC } from "react"
import { HiHeart, HiOutlineHeart } from "react-icons/hi2"

interface FooterWishlistItemProps {}

const FooterWishlistItem: FC<FooterWishlistItemProps> = ({}) => {
  const { data } = useWishListsCount()
  const pathname = usePathname()
  const isActive = pathname === "/wish-list"

  return (
    <ProtectedLink
      href='/wish-list'
      className='flex items-center h-full w-full justify-center'
    >
      <Indicator
        label={data?.data?.data?.count || 0}
        classNames={{
          indicator: "w-5 h-5 text-xs",
        }}
        className='flex flex-col items-center justify-center'
      >
        {isActive ? (
          <HiHeart className='w-6 h-6 text-primary' />
        ) : (
          <HiOutlineHeart className='w-6 h-6 text-gray-700' />
        )}
        <p
          className={`text-xs mt-1 font-light ${
            isActive ? "text-primary" : ""
          }`}
        >
          Wishlist
        </p>
      </Indicator>
    </ProtectedLink>
  )
}

export default FooterWishlistItem
