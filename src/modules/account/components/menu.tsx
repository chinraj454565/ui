"use client"
import { cn } from "@/libs/cn"
import { Box } from "@mantine/core"
import Link from "next/link"
import { usePathname } from "next/navigation"
import type { FC } from "react"

interface AccountMenuProps {}

const menuItems = [
  { href: "/account/info", label: "Account Information" },
  { href: "/account/orders?tab=orders", label: "Recent Orders" },
  { href: "/account/rewards", label: "Rewards" },
  // { href: "/account/affiliates", label: "Affiliates" },
  { href: "/account/addresses", label: "Addresses" },
  // { href: "/account/payments", label: "Payments & Credits" },
  // { href: "/account/email", label: "Email & Mail Preferences" },
]

const AccountMenu: FC<AccountMenuProps> = () => {
  const pathname = usePathname()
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
    </aside>
  )
}

export default AccountMenu
