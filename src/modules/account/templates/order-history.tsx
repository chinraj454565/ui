import { Button, TextInput } from "@mantine/core"
import type { FC } from "react"
import { CiSearch } from "react-icons/ci"
import TabsPage from "../components/tabs"

interface OrderHistoryTemplateProps {
  tab?: string
}

const OrderHistoryTemplate: FC<OrderHistoryTemplateProps> = ({ tab }) => {
  return (
    <div className=''>
      <div className='flex justify-between border-b-4 border-black pb-4'>
        <h1 className='text-lg md:text-2xl font-bold'>Your Orders</h1>
        <form action='' className='flex items-center gap-1'>
          <TextInput
            placeholder='Search all orders'
            leftSection={<CiSearch />}
          />
          <Button radius='xl'>Search Orders</Button>
        </form>
      </div>
      <TabsPage tab={tab} />
    </div>
  )
}

export default OrderHistoryTemplate
