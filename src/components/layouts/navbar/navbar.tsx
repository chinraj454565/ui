"use client"

import SignedIn from "@/modules/auth/components/signed-in"
import SignedOut from "@/modules/auth/components/signed-out"
import { useAuthModalStore } from "@/modules/auth/store"
import UserDropdown from "@/modules/common/components/user-dropdown"
import { Button, Skeleton } from "@mantine/core"
import { usePathname, useRouter } from "next/navigation"
import { useDebouncedValue } from "@mantine/hooks"
import { useQueryState } from "nuqs"
import { FC, useEffect, useState } from "react"
import { LuSearch } from "react-icons/lu"
import CartDropdown from "./cart-dropdown/cart-dropdown"
import { useStoreSetting } from "@/providers/store-setting-provider"
import OImage from "@/modules/common/components/o-image"
import Link from "next/link"
import MobileNavbar from "./mobile-navbar"
import WishlistDropdown from "@/old-components/layouts/navbar/wishlist-dropdown/wishlist-dropdown"

const Navbar: FC = () => {
  const pathname = usePathname()
  const router = useRouter()
  const { setCurrentView } = useAuthModalStore()
  const [search, setSearch] = useQueryState("q", {
    clearOnDefault: true,
    defaultValue: "",
  })
  const [inputValue, setInputValue] = useState(search || "")
  const [debouncedValue] = useDebouncedValue(inputValue, 400)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const { title, logo } = useStoreSetting()

  useEffect(() => {
    setSearch(debouncedValue)
  }, [debouncedValue, setSearch])

  return (
    <>
      <header className='bg-white sticky top-0 z-[99] '>
        <div className='container py-2 flex items-center justify-between gap-4 flex-wrap border-b-0 md:border-b-2'>
          <div className='flex items-center gap-3 flex-shrink-0'>
            <button
              className='md:hidden'
              onClick={() => setSidebarOpen(true)}
              aria-label='Open menu'
            >
              <svg
                className='w-6 h-6'
                fill='none'
                stroke='currentColor'
                strokeWidth='1.5'
                viewBox='0 0 24 24'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  d='M4 6h16M4 12h16M4 18h16'
                />
              </svg>
            </button>

            <Link href='/' className='block'>
              <OImage
                src={logo || "/logo.png"}
                alt={title}
                className='max-w-[120px] md:max-w-[200px] object-contain max-h-[50px]'
                width={200}
                height={100}
              />
            </Link>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault()
              router.push(`/search?q=${inputValue || ""}`)
            }}
            className='flex-1 bg-[#f4f4f4] h-10 px-3 rounded-md  items-center max-w-full hidden md:flex'
          >
            <button type='submit' aria-label='Search'>
              <LuSearch className='w-5 h-5 text-[#AEABAE]' />
            </button>
            <input
              type='search'
              name='q'
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder='Search for skin products'
              className='outline-none flex-1 w-full p-2 text-sm border-none bg-transparent'
            />
          </form>


          <div className=' flex items-center gap-2 md:gap-4'>
            <SignedOut>
              <UserDropdown />
            </SignedOut>

            <SignedIn
              loader={
                <div className='flex items-center justify-center gap-2'>
                  <Skeleton height={32} radius='xl' width={32} />
                  <div className='flex flex-col gap-1'>
                    <Skeleton height={16} width={60} />
                    <Skeleton height={16} width={60} />
                  </div>
                </div>
              }
            >
              {({ customer }) => <UserDropdown customer={customer} />}
            </SignedIn>

            <WishlistDropdown />

            <CartDropdown />
          </div>
        </div>
        <div className='px-3  '>
          <form
            onSubmit={(e) => {
              e.preventDefault()
              router.push(`/search?q=${inputValue || ""}`)
            }}
            className='flex-1 bg-[#f4f4f4] h-10 px-3 rounded-md  items-center max-w-full md:hidden flex'
          >
            <button type='submit' aria-label='Search'>
              <LuSearch className='w-5 h-5 text-[#AEABAE]' />
            </button>
            <input
              type='search'
              name='q'
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder='Search for skin products'
              className='outline-none flex-1 w-full p-2 text-sm border-none bg-transparent'
            />
          </form>
        </div>
      </header>

      {/* Mobile-only Sign-in prompt on home page */}
      {/* <SignedOut>
        {pathname === "/" && (
          <div className=' md:hidden'>
            <div className='container py-2 flex items-center justify-between'>
              <div>
                <p className='text-sm font-bold'>
                  Sign in for FREE Shipping 🚚
                </p>
                <p className='text-xs'>
                  Don&apos;t have an account?{" "}
                  <button
                    onClick={() => setCurrentView("sign-up-email")}
                    className='text-blue-600 underline'
                  >
                    Create an account
                  </button>
                </p>
              </div>
              <div>
                <Button
                  onClick={() => setCurrentView("sign-in-email")}
                  size='xs'
                  radius='xl'
                  className='px-6 text-white'
                >
                  Sign In
                </Button>
              </div>
            </div>
          </div>
        )}
      </SignedOut> */}
      <MobileNavbar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
    </>
  )
}

export default Navbar
