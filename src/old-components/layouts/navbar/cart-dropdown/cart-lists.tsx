"use client"

import ResponseRender from "@/components/common/response-render"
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
      <ResponseRender
        data={cart?.lineItems}
        empty={
          <div className='h-[100px] py-3 flex justify-center items-center'>
            Your cart is empty
          </div>
        }
        render={(lineItems) => (
          <div>
            <div className='overflow-y-auto max-h-[300px]'>
              {lineItems.map((item) => (
                <CartItem key={item.id} lineItem={item} />
              ))}
            </div>
            <div>
              <div className='flex justify-between items-center py-3 px-4'>
                <p className='text-sm font-bold'>
                  Subtotal ({cart?.totalItems} items)
                </p>
                <Rupee value={cart?.subtotal} />
              </div>
              <Button component={Link} href='/cart' fullWidth>
                View Basket & Checkout
              </Button>
            </div>
          </div>
        )}
      />
    </div>
  )
}
export default CartLists
