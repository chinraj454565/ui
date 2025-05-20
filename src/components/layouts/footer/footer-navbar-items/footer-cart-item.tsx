"use client"
import { useCartManager } from "@/modules/cart/queries/use-cart-manager"
import { Indicator } from "@mantine/core"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { type FC } from "react"
import { HiOutlineShoppingCart, HiShoppingCart } from "react-icons/hi2"

interface FooterCartItemProps {}

const FooterCartItem: FC<FooterCartItemProps> = ({}) => {
  const { cart } = useCartManager()
  const pathname = usePathname()
  const isActive = pathname === "/cart"

  return (
    <Link
      href='/cart'
      className='flex items-center h-full w-full justify-center'
    >
      <Indicator
        label={cart?.totalItems || 0}
        classNames={{
          indicator: "w-5 h-5 text-xs",
        }}
        className='flex flex-col items-center justify-center'
      >
        {isActive ? (
          <HiShoppingCart className='w-6 h-6 text-primary' />
        ) : (
          <HiOutlineShoppingCart className='w-6 h-6 text-gray-700' />
        )}
        <p
          className={`text-xs mt-1 font-light ${
            isActive ? "text-primary" : ""
          }`}
        >
          Cart
        </p>
      </Indicator>
    </Link>
  )
}

export default FooterCartItem
