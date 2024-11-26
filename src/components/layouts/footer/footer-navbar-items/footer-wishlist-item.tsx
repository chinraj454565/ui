"use client"
import IconHeart from "@/components/icons/icon-heart"
import IconHeartFill from "@/components/icons/icon-heart-fill"
import ProtectedLink from "@/modules/common/components/protected-link"
import { useWishListsCount } from "@/modules/wish-list/queries/use-wish-list-count"
import { Indicator } from "@mantine/core"
import { usePathname } from "next/navigation"
import { useState, type FC } from "react"

interface FooterWishlistItemProps {}

const FooterWishlistItem: FC<FooterWishlistItemProps> = ({}) => {
  const { data, isPending } = useWishListsCount()
  const pathname = usePathname()
  const [focused, setFocused] = useState(false)
  return (
    <ProtectedLink
      href='/wish-list'
      className='flex items-center h-full w-full justify-center'
    >
      <Indicator
        label={data?.data?.data?.count || 0}
        classNames={{
          indicator: "w-3 h-3 md:w-5 md:h-5 text-[11px] md:text-xs",
        }}
        className='flex flex-col items-center justify-center'
      >
        {focused || pathname === "/wish-list" ? (
          <IconHeartFill className='w-6 h-6' />
        ) : (
          <IconHeart className='w-6 h-6' />
        )}
        <p className='text-xs mt-1 font-light'>Wishlist</p>
      </Indicator>
    </ProtectedLink>
  )
}

export default FooterWishlistItem
