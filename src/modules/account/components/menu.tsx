"use client"
import { cn } from "@/libs/cn"
import { useSignOut } from "@/modules/auth/mutations/use-sign-out"
import { Box } from "@mantine/core"
import Link from "next/link"
import { usePathname } from "next/navigation"
import type { FC } from "react"

interface AccountMenuProps {}

const menuItems = [
  { href: "/account/info", label: "Account Information" },
  { href: "/account/addresses", label: "Addresses" },
  { href: "/account/orders?tab=orders", label: "Order History" },
  { href: "/account/rewards", label: "Rewards" },
  // { href: "/account/affiliates", label: "Affiliates" },
  { href: "/ai-skin-analysis", label: "AI Skin Analysis" },
  { href: "/account/skin-analysis", label: "Skin Analysis" },
  // { href: "/account/payments", label: "Payments & Credits" },
  // { href: "/account/email", label: "Email & Mail Preferences" },
]

const AccountMenu: FC<AccountMenuProps> = () => {
  const pathname = usePathname()
  const signOutMutation = useSignOut()
  return (
    <aside className='flex mt-6 md:mt-0 flex-col '>
      {menuItems.map((item) => (
        <Box
          key={item.href}
          color='primary'
          className={cn(
            "text-black flex text-sm py-2.5  border-b md:border-b-0  border-gray-200 hover:underline",
            {
              "font-bold": pathname === item.href.split("?")[0],
            }
          )}
          variant='text'
          component={Link}
          href={item.href}
        >
          {item.label}
        </Box>
      ))}

      <Box
        key='logout'
        color='primary'
        className='text-red-500 flex md:hidden text-sm py-2.5  border-b md:border-b-0  border-gray-200 hover:underline'
        variant='text'
        onClick={() => signOutMutation.mutate()}
      >
        Sign Out
      </Box>
    </aside>
  )
}

export default AccountMenu
