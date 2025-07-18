"use client"
import ProtectedLink from "@/modules/common/components/protected-link"
import Link from "next/link"
import { usePathname, useSearchParams } from "next/navigation"
import { useEffect, useState, type FC } from "react"
import {
  HiFire,
  HiHome,
  HiOutlineFire,
  HiOutlineHome,
  HiOutlineUser,
  HiUser,
} from "react-icons/hi2"
import FooterCartItem from "./footer-navbar-items/footer-cart-item"
import FooterWishlistItem from "./footer-navbar-items/footer-wishlist-item"

interface FooterNavbarProps {}

const FooterNavbar: FC<FooterNavbarProps> = () => {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const [isHotDealsActiveState, setIsHotDealsActiveState] = useState(false)

  // Update hot deals active state whenever pathname or search params change
  useEffect(() => {
    const tag = searchParams.get("tag")
    const isActive =
      pathname.includes("product-tag") &&
      (tag === "Hot Deals" || tag === "Hot+Deals")
    setIsHotDealsActiveState(isActive)
  }, [pathname, searchParams])

  const isActive = (path: string) => {
    if (path === "/" && pathname === "/") return true
    if (path !== "/" && pathname.startsWith(path)) return true
    return false
  }

  return (
    <div className='z-[1000]'>
      <div className='grid px-2 border-t grid-cols-5 h-16 gap-3 md:hidden bg-white fixed w-full bottom-0 left-0 z-[200]'>
        <Link
          href='/'
          className='active:bg-gray-100 flex items-center flex-col justify-center'
        >
          {isActive("/") ? (
            <HiHome className='w-6 h-6 text-primary' />
          ) : (
            <HiOutlineHome className='w-6 h-6 text-gray-700' />
          )}
          <p
            className={`text-xs mt-1 font-light ${
              isActive("/") ? "text-primary" : ""
            }`}
          >
            Home
          </p>
        </Link>
        <Link
          href='/product-tag?tag=Hot+Deals'
          className='active:bg-gray-100 flex items-center flex-col justify-center'
        >
          {isHotDealsActiveState ? (
            <HiFire className='w-6 h-6 text-primary' />
          ) : (
            <HiOutlineFire className='w-6 h-6 text-gray-700' />
          )}
          <p
            className={`text-xs mt-1 font-light ${
              isHotDealsActiveState ? "text-primary" : ""
            }`}
          >
            Hot Deal
          </p>
        </Link>
        <FooterWishlistItem />
        <FooterCartItem />
        <ProtectedLink
          href='/account/info'
          className='active:bg-gray-100 flex items-center flex-col justify-center'
        >
          {isActive("/account") ? (
            <HiUser className='w-6 h-6 text-primary' />
          ) : (
            <HiOutlineUser className='w-6 h-6 text-gray-700' />
          )}
          <p
            className={`text-xs mt-1 font-light ${
              isActive("/account") ? "text-primary" : ""
            }`}
          >
            Me
          </p>
        </ProtectedLink>
      </div>
    </div>
  )
}

export default FooterNavbar
