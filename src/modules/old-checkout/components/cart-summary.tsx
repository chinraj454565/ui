"use client"
import { useCartEligibility } from "@/modules/cart/hooks/use-cart-eligibility"
import { useCartMutations } from "@/modules/cart/mutations/use-cart-mutations"
import { useCartManager } from "@/modules/cart/queries/use-cart-manager"
import { getPaymentMethod } from "@/modules/core/lib/payment"
import { ICart } from "@/modules/types/cart"
import { Anchor, Divider } from "@mantine/core"
import Link from "next/link"
import { FC } from "react"
import { useCheckout } from "../providers/checkout-provider"
import { useCheckoutStore } from "../store/use-checkout-store"
import OrderButton from "./order-button"
import { useStoreSetting } from "@/providers/store-setting-provider"

interface CartSummaryProps {
  cart: ICart
  onPlaceOrder: () => void
}

const CartSummary: FC<CartSummaryProps> = ({ cart, onPlaceOrder }) => {
  const { isEligibleForCheckout } = useCartEligibility()
  const { handleAddressSelection } = useCartManager()
  const { updatePaymentMethodMutation } = useCartMutations(cart?.id)
  const { title } = useStoreSetting()

  const { setPaymentMethodSelected } = useCheckout()
  const {
    currentStep,
    isAddressValid,
    isPaymentValid,
    selectedAddress,
    selectedPaymentMethod,
    editingAddress,
    editingPaymentMethod,
    isCreatingAddress,
    tempSelectedId,
    setCurrentStep,
    setEditingAddress,
    setEditingPaymentMethod,
  } = useCheckoutStore()

  const formatPrice = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }

  return (
    <>
      <div className='flex flex-col gap-4'>
        <div className='lg:flex flex-col gap-2 hidden'>
          <OrderButton
            cart={cart}
            onPlaceOrder={onPlaceOrder}
            className='w-full'
          />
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
        <Divider />
        <div>
          <p className='text-sm font-semibold'>Order Summary</p>
          <table className='[&_td]:text-xs [&_td]:py-1 w-full'>
            <tbody>
              <tr>
                <td className='text-left'>Items:</td>
                <td className='text-right'>
                  {formatPrice(cart?.subtotal || 0)}
                </td>
              </tr>
              <tr>
                <td className='text-left'>Delivery:</td>
                <td className='text-right'>
                  {cart?.shippingTotal
                    ? formatPrice(cart.shippingTotal)
                    : "FREE"}
                </td>
              </tr>
              {cart?.discountTotal > 0 && (
                <tr>
                  <td className='text-left'>Discount:</td>
                  <td className='text-right text-red-500'>
                    -{formatPrice(cart.discountTotal - cart?.rewardPointValue)}
                  </td>
                </tr>
              )}
              {(cart?.rewardPointsApplied || 0) > 0 && (
                <tr>
                  <td className='text-left'>
                    Reward Points ({cart.rewardPointsApplied}):
                  </td>
                  <td className='text-right text-red-500'>
                    -{formatPrice(cart.rewardPointValue || 0)}
                  </td>
                </tr>
              )}
              {/* <tr>
                <td className='text-left'>Tax:</td>
                <td className='text-right'>
                  {formatPrice(cart?.taxTotal || 0)}
                </td>
              </tr> */}
            </tbody>
          </table>
        </div>
        <Divider />
        <div className='flex justify-between'>
          <p className='font-bold'>Order Total</p>
          <p>{formatPrice(cart?.total || 0)}</p>
        </div>
        {currentStep === "review" && (
          <>
            <Divider />
            <div>
              <h3 className='font-semibold mb-2'>Shipping to:</h3>
              {selectedAddress && (
                <div className='text-sm'>
                  <p>{`${selectedAddress.firstName} ${selectedAddress.lastName}`}</p>
                  <p>{selectedAddress.street}</p>
                  <p>{`${selectedAddress.city}, ${selectedAddress.zipCode}`}</p>
                  <p>{selectedAddress.phone}</p>
                </div>
              )}
            </div>
            <Divider />
            <div>
              <h3 className='font-semibold mb-2'>Payment Method:</h3>
              <p className='text-sm capitalize'>
                {getPaymentMethod(selectedPaymentMethod)}
              </p>
            </div>
          </>
        )}
      </div>
    </>
  )
}

export default CartSummary
