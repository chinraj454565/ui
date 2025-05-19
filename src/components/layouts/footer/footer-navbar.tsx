import ProtectedLink from "@/modules/common/components/protected-link"
import Link from "next/link"
import type { FC } from "react"
import { HiOutlineFire } from "react-icons/hi2"
import IconHome from "../../icons/icon-home"
import IconMe from "../../icons/icon-me"
import FooterCartItem from "./footer-navbar-items/footer-cart-item"
import FooterWishlistItem from "./footer-navbar-items/footer-wishlist-item"

interface FooterNavbarProps {}

const FooterNavbar: FC<FooterNavbarProps> = () => {
  return (
    <div className='z-[1000]'>
      <div className='grid px-2 border-t grid-cols-5 h-16 gap-3 md:hidden bg-white fixed w-full bottom-0 left-0 z-[200]'>
        <Link
          href='/'
          className='active:bg-gray-100 flex items-center flex-col justify-center '
        >
          <IconHome className='w-6 h-6' />
          <p className='text-xs mt-1 font-light'>Home</p>
        </Link>
        <Link
          href='/product-tag?tag=Hot+Deals'
          className='active:bg-gray-100 flex items-center flex-col justify-center '
        >
          <HiOutlineFire className='w-6 h-6 text-gray-700' />
          <p className='text-xs mt-1 font-light'>Hot Deal</p>
        </Link>
        <FooterWishlistItem />
        <FooterCartItem />
        <ProtectedLink
          href='/account/info'
          className='active:bg-gray-100 flex items-center flex-col justify-center '
        >
          <IconMe className='w-6 h-6' />
          <p className='text-xs mt-1 font-light'>Me</p>
        </ProtectedLink>
      </div>
    </div>
  )
}

export default FooterNavbar
