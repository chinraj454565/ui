"use client"
import IconBasket from "@/components/icons/icon-basket"
import IconBasketFill from "@/components/icons/icon-basket-fill"
import { useCartManager } from "@/modules/cart/queries/use-cart-manager"
import { Indicator } from "@mantine/core"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { type FC } from "react"

interface FooterCartItemProps {}

const FooterCartItem: FC<FooterCartItemProps> = ({}) => {
  const { cart } = useCartManager()
  const pathname = usePathname()
  return (
    <Link
      href='/cart'
      className=' flex items-center h-full w-full justify-center'
    >
      <Indicator
        label={cart?.totalItems || 0}
        classNames={{
          indicator: "w-3 h-3 md:w-5 md:h-5 text-[11px] md:text-xs",
        }}
        className='flex flex-col items-center justify-center'
      >
        {pathname === "/cart" ? (
          <IconBasketFill className='w-6 h-6' />
        ) : (
          <IconBasket className='w-6 h-6' />
        )}
        <p className='text-xs mt-1 font-light'>Cart</p>
      </Indicator>
    </Link>
  )
}

export default FooterCartItem
