"use client"
import { cn } from "@/libs/cn"
import { Anchor } from "@mantine/core"
import Link from "next/link"
import { usePathname } from "next/navigation"
import type { FC } from "react"

interface AccountMenuProps {}

const menuItems = [
  { href: "/account/info", label: "Account Information" },
  { href: "/account/replenish", label: "Auto Replenish" },
  { href: "/account/unlimited", label: "Same-Day Unlimited" },
  { href: "/account/orders", label: "Recent Orders" },
  { href: "/account/reservations", label: "Reservations" },
  { href: "/account/addresses", label: "Saved Addresses" },
  { href: "/account/payments", label: "Payments & Credits" },
  { href: "/account/email", label: "Email & Mail Preferences" },
]

const AccountMenu: FC<AccountMenuProps> = () => {
  const pathname = usePathname()
  return (
    <aside className='flex flex-col gap-5'>
      {menuItems.map((item) => (
        <Anchor
          key={item.href}
          color='black'
          className={cn(
            "text-black text-sm hover:underline",
            pathname === item.href && "font-bold"
          )}
          variant='text'
          component={Link}
          href={item.href}
        >
          {item.label}
        </Anchor>
      ))}
    </aside>
  )
}

export default AccountMenu
