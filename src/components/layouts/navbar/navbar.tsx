"use client"
import SignedIn from "@/modules/auth/components/signed-in"
import SignedOut from "@/modules/auth/components/signed-out"
import { useAuthModalStore } from "@/modules/auth/store"
import { useCartManager } from "@/modules/cart/queries/use-cart-manager"
import UserDropdown from "@/modules/common/components/user-dropdown"
import { Button, Skeleton } from "@mantine/core"
import Image from "next/image"
import Link from "next/link"
import { usePathname, useRouter, useSearchParams } from "next/navigation"

import ProtectedLink from "@/modules/common/components/protected-link"
import { useState, type FC } from "react"
import { LuSearch } from "react-icons/lu"
import IconBasket from "../../icons/icon-basket"
import IconCommunity from "../../icons/icon-community"
import IconHeart from "../../icons/icon-heart"
import IconStore from "../../icons/icon-store"

interface NavbarProps {}

const Navbar: FC<NavbarProps> = () => {
  const searchParams = useSearchParams()
  const { cart } = useCartManager()
  const pathname = usePathname()
  const [search, setSearch] = useState(searchParams.get("q") ?? "")
  const { setCurrentView } = useAuthModalStore()
  const router = useRouter()

  return (
    <>
      <header className=' bg-white shadow-card z-10'>
        <div className='container lg:py-5 py-3 flex items-center gap-2 sm:gap-5'>
          <Link
            href='/'
            className='text-base sm:text-lg  md:text-2xl tracking-[5px] font-medium'
          >
            <Image
              unoptimized
              src='/logo.png'
              alt='logo'
              className='max-w-[100px] md:max-w-[200px]'
              width={200}
              height={100}
            />
          </Link>
          <form
            onSubmit={(e) => {
              e.preventDefault()
              router.push(`/search?q=${search}`)
            }}
            className='border w-20 flex-1 items-center bg-gray-100 flex h-8 md:h-10 focus-within:bg-white px-2 rounded-full'
          >
            <LuSearch className='w-4 h-4' />
            <input
              type='search'
              name='q'
              defaultValue={search ?? ""}
              onChange={(e) => setSearch(e.target.value)}
              placeholder='Search'
              className='outline-none flex-1 p-2  sm:w-full  text-sm border-none bg-transparent'
            />
          </form>
          <div className='border-r pr-3 hidden lg:block'>
            <div className='flex '>
              <Link
                href=''
                className='flex px-2 py-2 group items-center md:gap-2'
              >
                <IconStore className='w-7 h-7 group-hover:fill-black' />
                <div className='flex flex-col'>
                  <span className='text-xs font-bold'>Preferences</span>
                  <span className='text-xs group-hover:border-black border-b-2 border-transparent'>
                    Choose your style
                  </span>
                </div>
              </Link>
              <Link
                href=''
                className='flex group px-2 py-2 items-center md:gap-2'
              >
                <IconCommunity className='w-7 h-7 group-hover:fill-black' />

                <span className='text-xs font-bold group-hover:border-black border-b-2 border-transparent'>
                  Community
                </span>
              </Link>
            </div>
          </div>
          <div className=' flex items-center md:gap-4'>
            <SignedOut>
              {/* <button
                onClick={() => setCurrentView("sign-in-email")}
                className='md:flex hidden group px-2 py-2 items-center md:gap-2'
              >
                <Image
                  src='https://www.sephora.com/img/ufe/icons/me32.svg'
                  alt='user'
                  width={32}
                  height={32}
                />
                <div className='flex flex-col'>
                  <span className='text-xs font-bold text-left'>Sign In</span>
                  <span className='text-xs group-hover:border-black border-b-2 border-transparent'>
                    for FREE Shipping🚌
                  </span>
                </div>
              </button> */}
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

            <ProtectedLink href='/wish-list' className='md:px-2 p-1 md:py-2'>
              <IconHeart className='md:w-6 md:h-6 w-5 h-5' />
            </ProtectedLink>

            <Link href='/cart' className='px-2 py-2 relative'>
              <IconBasket className='md:w-6 md:h-6 w-5 h-5' />
              {cart?.total_items ? (
                <div className='absolute top-0 right-0 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center'>
                  {cart?.total_items}
                </div>
              ) : null}
            </Link>
          </div>
        </div>
      </header>
      {pathname === "/" && (
        <div className='border-y md:hidden'>
          <div className='container py-3 flex justify-between'>
            <div>
              <p className='text-sm font-bold'>Sign in for FREE Shipping 🚚</p>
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
                onClick={() => setCurrentView("sign-in-phone")}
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
    </>
  )
}

export default Navbar
