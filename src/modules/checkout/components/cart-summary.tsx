"use client"
import { useCartManager } from "@/modules/cart/queries/use-cart-manager"
import { ICart } from "@/modules/types/cart"
import { Anchor, Button, Card, Divider } from "@mantine/core"
import type { FC } from "react"
import { FaChevronDown } from "react-icons/fa"

interface CartSummaryProps {
  cart: ICart
  onPlaceOrder: () => void
}

const CartSummary: FC<CartSummaryProps> = ({ cart, onPlaceOrder }) => {
  const { isEligibleForCheckout } = useCartManager()
  return (
    <>
      <div className='flex flex-col gap-4'>
        <div className='lg:flex flex-col gap-2 hidden'>
          <Button
            fullWidth
            disabled={!isEligibleForCheckout}
            onClick={onPlaceOrder}
          >
            Place Your Order
          </Button>{" "}
          <p className='text-xs'>
            By placing your order, you agree to BeautyBarn{" "}
            <Anchor className='text-xs'>privacy notice</Anchor> and{" "}
            <Anchor className='text-xs'>conditions of use.</Anchor>
          </p>
        </div>
        <Divider />
        <div>
          <p className='text-sm font-semibold'>Order Summary</p>
          <table className='[&_td]:text-xs [&_td]:py-1 w-full'>
            <tr>
              <td className='text-left'>Items:</td>
              <td className='text-right'>₹{cart?.subtotal}</td>
            </tr>
            <tr>
              <td className='text-left'>Delivery:</td>
              <td className='text-right'>FREE</td>
            </tr>
            <tr>
              <td className='text-left'>Total:</td>
              <td className='text-right'>₹{cart?.total}</td>
            </tr>
            <tr>
              <td className='text-left'>Promotion Applied:</td>
              <td className='text-right'>None</td>
            </tr>
          </table>
        </div>
        <Divider />
        <div className='flex justify-between'>
          <p className='font-bold'>Order Total</p>
          <p>₹{cart?.total}</p>
        </div>
        <Divider />
        <div className=''>
          <p className='text-sm font-semibold'>
            Your Savings: ₹ {cart?.discount_total} (38%)
          </p>
          <ul>
            <li className='text-xs'>Free Delivery</li>
            <li className='text-xs '>Item Discount</li>
          </ul>
          <Button
            variant='subtle'
            size='compact-xs'
            rightSection={<FaChevronDown size='10' />}
          >
            Details
          </Button>
        </div>
      </div>
      <Card.Section className='bg-secondary p-4 flex flex-col gap-1'>
        <Anchor className='text-xs'>How is delivery cost calculated?</Anchor>
        <Anchor className='text-xs'>
          Why didn t I qualify for FREE Delivery?
        </Anchor>
      </Card.Section>
    </>
  )
}

export default CartSummary
