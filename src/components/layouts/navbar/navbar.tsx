"use client"
import SignedIn from "@/modules/auth/components/signed-in"
import SignedOut from "@/modules/auth/components/signed-out"
import { useAuthModalStore } from "@/modules/auth/store"
import UserDropdown from "@/modules/common/components/user-dropdown"
import { Button, Skeleton } from "@mantine/core"
import Image from "next/image"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"

import { useDebouncedValue } from "@mantine/hooks"
import { useQueryState } from "nuqs"
import { type FC, useEffect, useState } from "react"
import { LuSearch } from "react-icons/lu"
import CartDropdown from "./cart-dropdown/cart-dropdown"
import WishlistDropdown from "./wishlist-dropdown/wishlist-dropdown"
import { useStoreSetting } from "@/providers/store-setting-provider"
import OImage from "@/modules/common/components/o-image"

interface NavbarProps {}

const Navbar: FC<NavbarProps> = () => {
  const pathname = usePathname()
  const [search, setSearch] = useQueryState("q", {
    clearOnDefault: true,
    defaultValue: "",
  })
  const [inputValue, setInputValue] = useState(search || "")
  const [debouncedValue] = useDebouncedValue(inputValue, 400)
  const { setCurrentView } = useAuthModalStore()
  const router = useRouter()

  const { title, logo } = useStoreSetting()

  useEffect(() => {
    setSearch(debouncedValue)
  }, [debouncedValue, setSearch])

  return (
    <>
      <header className=' bg-white shadow-card sticky top-0 z-[1000]'>
        <div className='container  flex items-center gap-2 py-2 sm:gap-5'>
          <Link
            href='/'
            className='text-base sm:text-lg  md:text-2xl tracking-[5px] font-medium'
          >
            {/* <Image
            //   unoptimized
            //   src='/logo.png'
            //   alt='logo'
            //   className='max-w-[120px] md:max-w-[200px]'
            //   width={200}
            //   height={100}
            // /> */}
            <OImage
              src={logo || "/logo.png"}
              alt={title}
              className='max-w-[120px] md:max-w-[200px] object-contain max-h-[50px]'
              width={200}
              height={100}
            />
          </Link>
          <form
            onSubmit={(e) => {
              e.preventDefault()
              router.push(`/search?q=${inputValue || ""}`)
            }}
            className='border w-16 flex-1 items-center bg-gray-100 flex h-8 md:h-10 focus-within:bg-white px-2 rounded-full'
          >
            <button type='submit'>
              <LuSearch className='w-4 h-4' />
            </button>
            <input
              type='search'
              name='q'
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder='Search'
              className='outline-none flex-1 w-full p-2  sm:w-full  text-sm border-none bg-transparent'
            />
          </form>

          <div className=' flex items-center gap-2 md:gap-4'>
            <SignedOut>
              <UserDropdown />
            </SignedOut>

            <SignedIn
              loader={
                <div className='hidden md:flex items-center justify-center gap-2'>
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
      </header>
      <SignedOut>
        {pathname === "/" && (
          <div className='border-y md:hidden'>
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
                  className=' px-6 text-white'
                >
                  Sign In
                </Button>
              </div>
            </div>
          </div>
        )}
      </SignedOut>
    </>
  )
}

export default Navbar
