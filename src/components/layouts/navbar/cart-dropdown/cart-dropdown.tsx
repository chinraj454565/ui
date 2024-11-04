import IconBasket from "@/components/icons/icon-basket"
import IconBasketFill from "@/components/icons/icon-basket-fill"
import { useCartManager } from "@/modules/cart/queries/use-cart-manager"
import { Anchor, Indicator, Menu, UnstyledButton } from "@mantine/core"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState, type FC } from "react"
import CartLists from "./cart-lists"

interface CartDropdownProps {}

const CartDropdown: FC<CartDropdownProps> = ({}) => {
  const { cart } = useCartManager()
  const [hovered, setHovered] = useState(false)
  const pathname = usePathname()

  return (
    <Menu
      trigger='hover'
      disabled={pathname === "/cart"}
      transitionProps={{ transition: "fade-up", duration: 300 }}
    >
      <Menu.Target>
        <UnstyledButton
          className='my-2'
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          <Link href='/cart' className='px-2 py-2 relative'>
            <Indicator
              label={cart?.totalItems || 0}
              classNames={{
                indicator: "w-5 h-5",
              }}
            >
              {hovered || pathname === "/cart" ? (
                <IconBasketFill className='md:w-6 md:h-6 w-5 h-5' />
              ) : (
                <IconBasket className='md:w-6 md:h-6 w-5 h-5' />
              )}
            </Indicator>
          </Link>
        </UnstyledButton>
      </Menu.Target>

      <Menu.Dropdown w={350}>
        <div className='flex justify-between border-b items-center px-4 py-2'>
          <p className='text-sm font-bold'>Recently Added</p>
          <Anchor component={Link} href='/cart' className='text-xs'>
            View all
          </Anchor>
        </div>
        <CartLists />
      </Menu.Dropdown>
    </Menu>
  )
}

export default CartDropdown
