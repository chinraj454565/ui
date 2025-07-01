import { useSignOut } from "@/modules/auth/mutations/use-sign-out"
import { useAuthModalStore } from "@/modules/auth/store"
import { ICustomerWithReward } from "@/modules/types/customer"
import { Button, Menu } from "@mantine/core"
import Image from "next/image"
import Link from "next/link"
import type { FC } from "react"
import { useState } from "react"
import { useCustomerRewardPoints } from "../hooks/use-customer-reward-points"
import OImage from "./o-image"
import UserDropdownItem from "./user-dropdown-item"
import { SolarUserLinear } from "@/components/icons/solar/user-linear"

interface UserDropdownProps {
  customer?: ICustomerWithReward
}

const UserDropdown: FC<UserDropdownProps> = ({ customer }) => {
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [showOverlay, setShowOverlay] = useState(false)

  const signOutMutation = useSignOut()
  const { setIsModalOpened, setCurrentView } = useAuthModalStore()
  const rewardPoints = useCustomerRewardPoints()

  const handleOpenAuthModal = (view: Parameters<typeof setCurrentView>[0]) => {
    setShowOverlay(true)
    setTimeout(() => {
      setIsTransitioning(true)
    }, 10)

    setTimeout(() => {
      setCurrentView(view)
      setIsModalOpened(true)
      setShowOverlay(false)
      setIsTransitioning(false)
    }, 900)
  }

  const handleSignOut = () => {
    setShowOverlay(true)
    setTimeout(() => {
      setIsTransitioning(true)
    }, 10)

    setTimeout(() => {
      signOutMutation.mutate()
      setShowOverlay(false)
      setIsTransitioning(false)
    }, 900)
  }

  return (
    <>
      {/* Full-screen white overlay */}
      {/* {showOverlay && (
        <div
          className={`fixed inset-0 bg-white z-50 flex items-center justify-center transition-all duration-500 ${
            isTransitioning ? "opacity-100" : "opacity-0"
          }`}s
        ></div>
      )} */}

      <Menu
        trigger='hover'
        transitionProps={{ transition: "fade-up", duration: 300 }}
      >
        <Menu.Target>
          {/* {customer ? (
            <button className='md:flex hidden group px-2 py-2 items-center md:gap-2'>
              <Image src='/me-active.svg' alt='user' width={32} height={32} />
              <div className='flex flex-col'>
                <span className='text-xs font-bold text-left'>
                  Hi,{" "}
                  {customer.firstName?.length > 10
                    ? customer?.firstName.slice(0, 10) + "…"
                    : customer?.firstName}
                </span>
                <Link
                  href='/account/rewards'
                  className='text-xs group-hover:border-black border-b-2 border-transparent'
                >
                  Points {parseInt(rewardPoints?.toString())}
                </Link>
              </div>
            </button>
          ) : (
            <button
              onClick={() => handleOpenAuthModal("sign-in-email")}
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
            </button>
          )} */}
          <button className='px-2 py-5'>
            <SolarUserLinear className='w-6 h-6' />
          </button>
        </Menu.Target>

        <Menu.Dropdown w={350}>
          {customer ? (
            <div className='flex p-2 gap-2 items-center'>
              {customer?.avatarUrl ? (
                <OImage
                  className='rounded-full w-12 h-12'
                  notCld={customer?.avatarUrl?.includes("https")}
                  src={customer?.avatarUrl}
                  alt='user'
                  width={50}
                  height={50}
                />
              ) : (
                <div className='w-8 h-8 bg-gray-300 rounded-full'></div>
              )}
              <div className='flex flex-col gap-0.5'>
                <p className='text-sm font-bold leading-tight'>
                  Happy{" "}
                  {new Date().toLocaleDateString("en-US", { weekday: "long" })},{" "}
                  Hi,{" "}
                  {customer?.firstName?.length > 10
                    ? customer?.firstName.slice(0, 10) + "…"
                    : customer?.firstName}
                </p>
                <p className='text-sm'>{customer?.email}</p>
              </div>
            </div>
          ) : (
            <div>
              <div className='flex p-2 gap-2 items-center'>
                <div className='w-14 h-14'>
                  <Image
                    src='/me-active.svg'
                    alt='user'
                    width={80}
                    height={80}
                  />
                </div>
                <div className='flex flex-col gap-0.5'>
                  <p className='text-sm font-bold leading-tight'>
                    Happy{" "}
                    {new Date().toLocaleDateString("en-US", {
                      weekday: "long",
                    })}
                    , Beautiful
                  </p>
                  <p className='text-xs'>
                    Sign in for FREE standard shipping on all orders.
                  </p>
                </div>
              </div>
              <div className='flex items-center mx-3 gap-4'>
                <Button
                  fullWidth
                  size='xs'
                  onClick={() => handleOpenAuthModal("sign-in-email")}
                >
                  Sign In
                </Button>
                <Button
                  variant='outline'
                  fullWidth
                  size='xs'
                  onClick={() => handleOpenAuthModal("sign-up-email")}
                >
                  Sign Up
                </Button>
              </div>
            </div>
          )}
          <Menu.Divider />
          <UserDropdownItem
            icon='track'
            title='Orders'
            description='View and track your orders'
            href={customer ? "/account/orders" : undefined}
            onClick={
              !customer ? () => handleOpenAuthModal("sign-up-email") : undefined
            }
          />

          <UserDropdownItem
            icon='heart'
            title='Loves'
            description='View saved products'
            href={customer ? "/wish-list" : undefined}
            onClick={
              !customer ? () => handleOpenAuthModal("sign-up-email") : undefined
            }
          />

          <Menu.Divider />

          <UserDropdownItem
            icon='account'
            title='Account Settings'
            description='Manage your account settings'
            href={customer ? "/account/info" : undefined}
            onClick={
              !customer ? () => handleOpenAuthModal("sign-up-email") : undefined
            }
          />
          {customer && (
            <>
              <Menu.Divider />
              <Menu.Item
                color='red'
                onClick={handleSignOut}
                disabled={signOutMutation.isPending}
              >
                Sign Out
              </Menu.Item>
            </>
          )}
        </Menu.Dropdown>
      </Menu>
    </>
  )
}

export default UserDropdown
