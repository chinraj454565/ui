"use client"
import { useCartEligibility } from "@/modules/cart/hooks/use-cart-eligibility"
import { ICart } from "@/modules/types/cart"
import { Anchor, Button, Divider } from "@mantine/core"
import { FC } from "react"
import { useCheckoutStore } from "../store/use-checkout-store"

interface CartSummaryProps {
  cart: ICart
  onPlaceOrder: () => void
}

const CartSummary: FC<CartSummaryProps> = ({ cart, onPlaceOrder }) => {
  const { isEligibleForCheckout } = useCartEligibility()
  const {
    currentStep,
    isAddressValid,
    isPaymentValid,
    selectedAddress,
    selectedPaymentMethod,
  } = useCheckoutStore()

  const getButtonText = () => {
    switch (currentStep) {
      case "shipping":
        return selectedAddress ? "Use this address" : "Add shipping address"
      case "payment":
        return "Use this payment method"
      case "review":
        return "Place your order"
      default:
        return "Proceed to checkout"
    }
  }

  const isButtonDisabled = () => {
    switch (currentStep) {
      case "shipping":
        return !isAddressValid
      case "payment":
        return !isPaymentValid || !selectedPaymentMethod
      case "review":
        return (
          !isEligibleForCheckout || !selectedAddress || !selectedPaymentMethod
        )
      default:
        return false
    }
  }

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
          <Button
            fullWidth
            disabled={isButtonDisabled()}
            onClick={onPlaceOrder}
          >
            {getButtonText()}
          </Button>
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
              <tr>
                <td className='text-left'>Tax:</td>
                <td className='text-right'>
                  {formatPrice(cart?.taxTotal || 0)}
                </td>
              </tr>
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
                {selectedPaymentMethod === "cashOnDelivery"
                  ? "Cash on Delivery"
                  : "Credit/Debit Card"}
              </p>
            </div>
          </>
        )}
      </div>
    </>
  )
}

export default CartSummary
