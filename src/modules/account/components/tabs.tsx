"use client"

import { Tabs } from "@mantine/core"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import type { FC } from "react"
import BuyAgain from "../order-tabs/buy-again"
import CancelledOrder from "../order-tabs/cancelled"
import NotShipped from "../order-tabs/not-shipped"
import OrderTabs from "../order-tabs/order"

interface TabsPageProps {
  tab?: string
}

const TabsPage: FC<TabsPageProps> = ({ tab }) => {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  return (
    <Tabs
      className='mt-5'
      defaultValue={tab}
      value={tab}
      onChange={(value) => {
        const newParams = new URLSearchParams(searchParams.toString())
        newParams.set("tab", value ?? "")
        router.push(`${pathname}?${newParams.toString()}`)
      }}
    >
      <Tabs.List>
        <Tabs.Tab value='orders'>Orders</Tabs.Tab>
        <Tabs.Tab value='buy_again'>Buy Again</Tabs.Tab>
        <Tabs.Tab value='not_shipped'>Not Yet Shipped</Tabs.Tab>
        <Tabs.Tab value='cancelled'>Cancelled Orders</Tabs.Tab>
      </Tabs.List>

      <Tabs.Panel value='orders'>
        <OrderTabs />
      </Tabs.Panel>
      <Tabs.Panel value='buy_again'>
        <BuyAgain />
      </Tabs.Panel>
      <Tabs.Panel value='not_shipped'>
        <NotShipped />
      </Tabs.Panel>
      <Tabs.Panel value='cancelled'>
        <CancelledOrder />
      </Tabs.Panel>
    </Tabs>
  )
}

export default TabsPage
