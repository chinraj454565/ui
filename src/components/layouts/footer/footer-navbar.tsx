import Link from "next/link"
import type { FC } from "react"
import IconCommunity from "../../icons/icon-community"
import IconHome from "../../icons/icon-home"
import IconMe from "../../icons/icon-me"
import IconOffers from "../../icons/icon-offers"
import IconShop from "../../icons/icon-shop"
import IconStore from "../../icons/icon-store"

interface FooterNavbarProps {}

const FooterNavbar: FC<FooterNavbarProps> = () => {
  return (
    <div className='mt-16'>
      <div className='grid px-2 border-t grid-cols-6 gap-3 md:hidden bg-white fixed h-16 w-full bottom-0 left-0 z-50'>
        <Link
          href='/'
          className='active:bg-gray-100 flex items-center flex-col justify-center '
        >
          <IconHome className='w-6 h-6' />
          <p className='text-xs mt-1 font-light'>Home</p>
        </Link>
        <Link
          href='/'
          className='active:bg-gray-100 flex items-center flex-col justify-center '
        >
          <IconShop className='w-6 h-6' />
          <p className='text-xs mt-1 font-light'>Shop</p>
        </Link>
        <Link
          href='/'
          className='active:bg-gray-100 flex items-center flex-col justify-center '
        >
          <IconOffers className='w-6 h-6' />
          <p className='text-xs mt-1 font-light'>Offers</p>
        </Link>
        <Link
          href='/account/info'
          className='active:bg-gray-100 flex items-center flex-col justify-center '
        >
          <IconMe className='w-6 h-6' />
          <p className='text-xs mt-1 font-light'>Me</p>
        </Link>
        <Link
          href='/'
          className='active:bg-gray-100 flex items-center flex-col justify-center '
        >
          <IconCommunity className='w-6 h-6' />
          <p className='text-xs mt-1 font-light'>Community</p>
        </Link>
        <Link
          href='/'
          className='active:bg-gray-100 flex items-center flex-col justify-center '
        >
          <IconStore className='w-6 h-6' />
          <p className='text-xs mt-1 font-light'>Store</p>
        </Link>
      </div>
    </div>
  )
}

export default FooterNavbar
