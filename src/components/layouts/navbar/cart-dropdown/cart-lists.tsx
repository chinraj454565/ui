"use client"

import { useCartManager } from "@/modules/cart/queries/use-cart-manager"
import Rupee from "@/modules/common/components/rupee"
import { Button } from "@mantine/core"
import Link from "next/link"
import type { FC } from "react"
import CartItem from "./cart-item"

interface CartListsProps {}

const CartLists: FC<CartListsProps> = ({}) => {
  const { cart } = useCartManager()

  return (
    <div className='divide-y'>
      <div className='overflow-y-auto max-h-[300px]'>
        {cart?.lineItems?.map((item) => (
          <CartItem key={item.id} lineItem={item} />
        ))}
        {cart?.lineItems?.length === 0 && (
          <div className='flex justify-center items-center h-full'>
            <p className='text-sm text-gray-500'>Your cart is empty</p>
          </div>
        )}
      </div>
      <div>
        <div className='flex justify-between items-center py-3 px-4'>
          <p className='text-sm font-bold'>
            Subtotal ({cart?.total_items} items)
          </p>
          <Rupee value={cart?.subtotal} />
        </div>
        <Button component={Link} href='/cart' fullWidth>
          View Basket & Checkout
        </Button>
      </div>
    </div>
  )
}
export default CartLists
