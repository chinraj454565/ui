"use client"

import { Pagination, Tabs } from "@mantine/core"
import { useQueryState } from "nuqs"
import { type FC } from "react"
import { useOrderProvider } from "../providers/order-provider"
import OrderLists from "./orders/order-lists"

interface TabsPageProps {
  tab?: string
}

const TabsPage: FC<TabsPageProps> = ({ tab }) => {
  const { ordersData } = useOrderProvider()
  const [page, setPage] = useQueryState("page", {
    shallow: true,
    defaultValue: "1",
  })
  const [currentTab, setCurrentTab] = useQueryState("tab", {
    shallow: true,
    defaultValue: tab ?? "orders",
  })
  const [status, setStatus] = useQueryState("status", {
    defaultValue: "all",
  })
  return (
    <>
      <Tabs
        className='mt-5'
        value={currentTab}
        onChange={(value) => {
          setCurrentTab(value)
          if (value === "orders") {
            setStatus("all")
          } else if (value === "buy_again") {
            setStatus("buy-again")
          } else if (value === "not_shipped") {
            setStatus("not-shipped")
          } else if (value === "cancelled") {
            setStatus("cancelled")
          }
        }}
      >
        <Tabs.List>
          <Tabs.Tab value='orders'>Orders</Tabs.Tab>
          {/* <Tabs.Tab value='buy_again'>Buy Again</Tabs.Tab> */}
          <Tabs.Tab value='not_shipped'>Not Yet Shipped</Tabs.Tab>
          <Tabs.Tab value='cancelled'>Cancelled Orders</Tabs.Tab>
        </Tabs.List>

        {/* <Tabs.Panel value='orders'>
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
      </Tabs.Panel> */}
      </Tabs>
      <OrderLists />

      <Pagination
        className='mb-3 md:mb-0'
        total={ordersData?.data?.meta?.lastPage ?? 0}
        value={ordersData?.data?.meta?.currentPage ?? 1}
        onChange={(page) => {
          setPage(page.toString())
        }}
      />
    </>
  )
}

export default TabsPage
