import IconHeart from "@/components/icons/icon-heart"
import IconHeartFill from "@/components/icons/icon-heart-fill"
import SignedIn from "@/modules/auth/components/signed-in"
import ProtectedLink from "@/modules/common/components/protected-link"
import { useWishListsCount } from "@/modules/wish-list/queries/use-wish-list-count"

import { Anchor, Indicator, Menu, UnstyledButton } from "@mantine/core"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState, type FC } from "react"
import WishListLists from "./wishlist-lists"

interface WishlistDropdownProps {}

const WishlistDropdown: FC<WishlistDropdownProps> = ({}) => {
  const { data, isPending } = useWishListsCount()
  const [hovered, setHovered] = useState(false)
  const pathname = usePathname()
  return (
    <Menu
      trigger='hover'
      disabled={pathname === "/wish-list"}
      transitionProps={{ transition: "fade-up", duration: 300 }}
    >
      <Menu.Target>
        <UnstyledButton
          className='my-2'
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          <ProtectedLink
            href='/wish-list'
            className='flex items-center justify-center'
          >
            <Indicator
              disabled={!data?.data?.data?.count}
              label={data?.data?.data?.count}
              classNames={{
                indicator: "w-5 h-5",
              }}
            >
              {hovered || pathname === "/wish-list" ? (
                <IconHeartFill className='md:w-6 md:h-6 w-5 h-5' />
              ) : (
                <IconHeart className='md:w-6 md:h-6 w-5 h-5' />
              )}
            </Indicator>
          </ProtectedLink>
        </UnstyledButton>
      </Menu.Target>
      <SignedIn>
        <Menu.Dropdown w={350}>
          <div className='flex justify-between border-b items-center px-4 py-2'>
            <p className='text-sm font-bold'>Recently Loved</p>
            <Anchor component={Link} href='/wish-list' className='text-xs'>
              View all
            </Anchor>
          </div>
          <WishListLists />
        </Menu.Dropdown>
      </SignedIn>
    </Menu>
  )
}

export default WishlistDropdown
