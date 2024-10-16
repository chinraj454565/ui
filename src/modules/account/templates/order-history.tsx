"use client"
import { Button, TextInput } from "@mantine/core"
import { useDebouncedValue } from "@mantine/hooks"
import { useQueryState } from "nuqs"
import type { FC } from "react"
import { useEffect, useState } from "react"
import { CiSearch } from "react-icons/ci"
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
        <form onSubmit={handleSubmit} className='flex items-center gap-1'>
          <TextInput
            placeholder='Search orders by title'
            leftSection={<CiSearch />}
            value={inputValue}
            onChange={(e) => setInputValue(e.currentTarget.value)}
          />
          <Button type='submit' radius='xl'>
            Search Orders
          </Button>
        </form>
      </div>
      <TabsPage tab={tab} />
    </OrderProvider>
  )
}

export default OrderHistoryTemplate
