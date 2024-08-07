import { Card } from "@mantine/core"
import type { FC } from "react"
import { IconStandardCart } from "../../../components/icons"
import CartProduct from "./cart-product"

interface StandardCartProps {}

const StandardCart: FC<StandardCartProps> = () => {
  return (
    <Card shadow='xl' className='shadow-card w-full'>
      <Card.Section className='border-b py-3 flex items-center px-4 gap-4'>
        <IconStandardCart size={24} color='#000000' />
        <p className='text-xl font-bold'>Get It Shipped (5)</p>
      </Card.Section>
      <Card.Section className='border-b py-3 flex items-center px-4 gap-4'>
        <p className='text-sm'>
          You now qualify for{" "}
          <strong className='text-primary'>FREE Standard Shipping.</strong>
        </p>
      </Card.Section>
      <Card.Section className='p-4'>
        <div className='divide-y'>
          <CartProduct />
          <CartProduct />
        </div>
      </Card.Section>
    </Card>
  )
}

export default StandardCart
