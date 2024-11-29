import IconHeart from "@/components/icons/icon-heart"
import IconHeartFill from "@/components/icons/icon-heart-fill"
import ProtectedLink from "@/modules/common/components/protected-link"
import { useWishListsCount } from "@/modules/wish-list/queries/use-wish-list-count"

import { Anchor, Indicator, Menu, UnstyledButton } from "@mantine/core"
import { useMediaQuery } from "@mantine/hooks"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState, type FC } from "react"
import WishListLists from "./wishlist-lists"

interface WishlistDropdownProps {}

const WishlistDropdown: FC<WishlistDropdownProps> = ({}) => {
  const { data, isPending } = useWishListsCount()
  const [hovered, setHovered] = useState(false)
  const pathname = usePathname()
  const isMobile = useMediaQuery("(max-width: 768px)")
  return (
    <Menu
      trigger={!isMobile ? "hover" : "click"}
      disabled={pathname === "/wish-list"}
      transitionProps={{ transition: "fade-up", duration: 300 }}
    >
      <Menu.Target>
        <UnstyledButton
          className=' py-2 hidden md:flex'
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          <ProtectedLink
            href='/wish-list'
            className='flex items-center h-full w-full justify-center'
          >
            <Indicator
              label={data?.data?.data?.count || 0}
              classNames={{
                indicator: "w-3 h-3 md:w-5 md:h-5 text-[11px] md:text-xs",
              }}
            >
              {hovered || pathname === "/wish-list" ? (
                <IconHeartFill className='w-6 h-6' />
              ) : (
                <IconHeart className='w-6 h-6' />
              )}
            </Indicator>
          </ProtectedLink>
        </UnstyledButton>
      </Menu.Target>
      <Menu.Dropdown w={350}>
        <div className='flex justify-between border-b items-center px-4 py-2'>
          <p className='text-sm font-bold'>Recently Loved</p>
          <Anchor component={Link} href='/wish-list' className='text-xs'>
            View all
          </Anchor>
        </div>
        <WishListLists />
      </Menu.Dropdown>
    </Menu>
  )
}

export default WishlistDropdown
