"use client"
import { useDebouncedValue } from "@mantine/hooks"
import { useQueryState } from "nuqs"
import type { FC } from "react"
import { useEffect, useState } from "react"
import TabsPage from "../components/tabs"
import OrderProvider from "../providers/order-provider"

interface OrderHistoryTemplateProps {
  tab?: string
}

const OrderHistoryTemplate: FC<OrderHistoryTemplateProps> = ({ tab }) => {
  const [search, setSearch] = useQueryState("search", {
    shallow: true,
  })
  const [inputValue, setInputValue] = useState(search || "")
  const [debouncedValue] = useDebouncedValue(inputValue, 300)

  useEffect(() => {
    setSearch(debouncedValue)
  }, [debouncedValue, setSearch])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSearch(inputValue)
  }

  return (
    <OrderProvider>
      <div className='flex justify-between border-b-4 border-black pb-4'>
        <h1 className='text-lg md:text-2xl font-bold'>Your Orders</h1>
      </div>
      <TabsPage tab={tab} />
    </OrderProvider>
  )
}

export default OrderHistoryTemplate
