"use client"

import { Card, Anchor } from "@mantine/core"
import Link from "next/link"
import { FC } from "react"
import OrderButton from "../components/order-button"
import { ICart } from "@/modules/types/cart"
import { useStoreSetting } from "@/providers/store-setting-provider"

interface PlaceOrderProps {
  cart: ICart
  onPlaceOrder: () => void
}

export const PlaceOrder: FC<PlaceOrderProps> = ({ cart, onPlaceOrder }) => {
  const { title } = useStoreSetting()

  const formatPrice = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }

  return (
    <Card withBorder className='w-full bg-white z-[1000] px-4 py-3'>
      <div className='flex items-center gap-4'>
        <OrderButton
          cart={cart}
          onPlaceOrder={onPlaceOrder}
          radius='sm'
          fullWidth
          className='max-w-[170px]'
        />
        <div className='flex flex-col gap-0.5'>
          <p className='text-sm font-semibold'>
            Order Total: {formatPrice(cart?.total || 0)}
          </p>
          <p className='text-xs'>
            By placing your order, you agree to {title}
            <Anchor
              component={Link}
              href='/privacy-policy'
              target='_blank'
              className='text-xs'
            >
              privacy notice
            </Anchor>{" "}
            and{" "}
            <Anchor
              component={Link}
              href='/terms-and-conditions'
              target='_blank'
              className='text-xs'
            >
              conditions of use.
            </Anchor>
          </p>
        </div>
      </div>
    </Card>
  )
}
