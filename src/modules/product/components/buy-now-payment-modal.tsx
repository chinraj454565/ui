"use client"
import { FC, useState, useMemo, useCallback } from "react"
import { Button, Card, Text, Divider, Radio } from "@mantine/core"
import { CiLock } from "react-icons/ci"
import Image from "next/image"
import ResponsiveModal from "@/modules/common/components/responsive-modal"
import { useCartManager } from "@/modules/cart/queries/use-cart-manager"
import { useCartMutations } from "@/modules/cart/mutations/use-cart-mutations"
import { useCustomerRewardPoints } from "@/modules/common/hooks/use-customer-reward-points"
import RewardPointsForm from "@/modules/checkout/forms/reward-points/form"
import DiscountForm from "@/modules/cart/forms/discount-form"
import { toast } from "react-toastify"
import { PaymentMethod } from "@/modules/checkout/store/use-checkout-store"

interface BuyNowPaymentModalProps {
  opened: boolean
  onClose: () => void
  onPaymentComplete: () => void
}

// Define available payment methods (matching checkout module)
const AVAILABLE_PAYMENT_METHODS: {
  value: Exclude<PaymentMethod, null>
  label: string
  description: string
}[] = [
  {
    value: "ccavenue",
    label: "Credit/Debit Card (CCAvenue)",
    description: "Secure payments via CCAvenue. All major cards accepted.",
  },
]

const cards = [
  { name: "Visa", icon: "/payments/visa.svg" },
  { name: "Mastercard", icon: "/payments/mastercard.svg" },
  { name: "American Express", icon: "/payments/americanExpress.svg" },
  { name: "Discover", icon: "/payments/discover.svg" },
]

const BuyNowPaymentModal: FC<BuyNowPaymentModalProps> = ({
  opened,
  onClose,
  onPaymentComplete,
}) => {
  const { cart } = useCartManager()
  const { updatePaymentMethodMutation } = useCartMutations(cart?.id)
  const [selectedPaymentMethod, setSelectedPaymentMethod] =
    useState<PaymentMethod>(null)
  const customerRewardPoints = useCustomerRewardPoints()

  const availableBalance =
    customerRewardPoints - (cart?.rewardPointsApplied || 0)

  const formatPrice = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }

  // Render card options
  const renderCardOptions = useMemo(
    () => (
      <div className='grid grid-cols-4 gap-2 mt-2'>
        {cards.map((method) => (
          <Image
            src={method.icon}
            alt={method.name}
            className='w-full border rounded h-full object-contain'
            width={50}
            height={50}
            key={method.name}
          />
        ))}
      </div>
    ),
    []
  )

  const handlePaymentMethodChange = useCallback((value: string | null) => {
    // Convert empty string to null for proper PaymentMethod type
    setSelectedPaymentMethod(value === "" ? null : (value as PaymentMethod))
  }, [])

  const handleUsePaymentMethod = useCallback(async () => {
    if (selectedPaymentMethod && cart?.id) {
      try {
        console.log(
          "Updating payment method for cart:",
          cart.id,
          "to",
          selectedPaymentMethod
        )
        await updatePaymentMethodMutation.mutateAsync(selectedPaymentMethod)
        toast.success("Payment method updated successfully")
        onPaymentComplete()
      } catch (error) {
        console.error("Error updating payment method:", error)
        toast.error("Failed to update payment method")
      }
    } else if ((cart?.total ?? 0) === 0) {
      // No payment method needed for zero total
      onPaymentComplete()
    } else {
      toast.error("Please select a payment method")
    }
  }, [
    selectedPaymentMethod,
    cart?.id,
    cart?.total,
    updatePaymentMethodMutation,
    onPaymentComplete,
  ])

  const canContinue = selectedPaymentMethod || (cart?.total ?? 0) === 0

  return (
    <ResponsiveModal
      opened={opened}
      onClose={onClose}
      title='Pay with'
      mobileMaxHeight={90}
      classNames={{
        title: "text-lg font-semibold",
        header: "border-b pb-4",
        body: "p-0",
      }}
    >
      <div className='space-y-6'>
        {/* Payment Content */}
        <Card className='shadow-card'>
          <div>
            {/* Available Balance */}
            <div className='flex items-center justify-between'>
              <h2 className='text-lg font-semibold'>Your available balance</h2>
              <p className='text-sm'>
                {Math.max(0, availableBalance)} (₹
                {Math.max(0, Math.floor(availableBalance / 10))})
              </p>
            </div>
            <Divider className='my-3' />

            {/* Reward Points Form */}
            <RewardPointsForm />

            {/* Coupon Code Section */}
            <div className='mt-6'>
              <p className='text-sm font-semibold mb-3'>
                Gift cards, Vouchers & Promotional codes
              </p>
              <DiscountForm />
            </div>

            {/* Payment Method Section */}
            <div className='mt-6'>
              <h2 className='text-lg font-semibold'>Payment Method</h2>
              <Divider className='my-3' />

              {/* Zero Total Message */}
              {(cart?.total ?? 0) === 0 && (
                <div className='bg-green-50 border border-green-200 rounded-lg p-4 mb-4'>
                  <div className='flex items-center gap-2'>
                    <div className='w-2 h-2 bg-green-500 rounded-full'></div>
                    <p className='text-green-700 font-medium'>
                      No payment required
                    </p>
                  </div>
                  <p className='text-green-600 text-sm mt-1'>
                    Your order total is ₹0 after applying reward points and
                    discounts.
                  </p>
                </div>
              )}

              {/* Payment Method Radio Group */}
              <div>
                <Radio.Group
                  value={selectedPaymentMethod || ""}
                  onChange={handlePaymentMethodChange}
                  className='mt-6'
                >
                  <div className='space-y-5 border-b pb-5'>
                    {/* None option for deselection */}
                    {(cart?.total ?? 0) > 0 && (
                      <Radio
                        value=''
                        label={
                          <div className='flex flex-col gap-1'>
                            <p className='font-bold text-gray-600'>None</p>
                            <p className='text-xs text-gray-500'>
                              No payment method selected
                            </p>
                          </div>
                        }
                      />
                    )}

                    {AVAILABLE_PAYMENT_METHODS.map((method) => (
                      <Radio
                        key={method.value}
                        value={method.value}
                        label={
                          <div className='flex flex-col gap-2'>
                            <p className='font-bold'>{method.label}</p>
                            {method.value === "ccavenue" && renderCardOptions}
                            <p className='text-xs text-gray-500'>
                              {method.description}
                            </p>
                          </div>
                        }
                        disabled={(cart?.total ?? 0) === 0}
                      />
                    ))}
                  </div>
                </Radio.Group>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          {cart && (
            <div className='mt-6'>
              <Divider className='mb-4' />
              <div className='space-y-3'>
                <div className='flex justify-between items-center'>
                  <Text size='sm'>Subtotal</Text>
                  <Text size='sm'>{formatPrice(cart.subtotal || 0)}</Text>
                </div>

                {cart.discountTotal > 0 && (
                  <div className='flex justify-between items-center'>
                    <Text size='sm' c='green.6'>
                      Discount
                    </Text>
                    <Text size='sm' c='green.6'>
                      -{formatPrice(cart.discountTotal)}
                    </Text>
                  </div>
                )}

                {cart.shippingTotal > 0 && (
                  <div className='flex justify-between items-center'>
                    <Text size='sm'>Shipping</Text>
                    <Text size='sm'>{formatPrice(cart.shippingTotal)}</Text>
                  </div>
                )}

                <Divider />

                <div className='flex justify-between items-center'>
                  <Text fw={600}>Total Amount</Text>
                  <Text fw={600} size='lg'>
                    {formatPrice(cart.total || 0)}
                  </Text>
                </div>
              </div>
            </div>
          )}

          {/* Continue Button */}
          {canContinue && (
            <Card.Section className='pb-3 bg-secondary px-3'>
              <Button
                onClick={handleUsePaymentMethod}
                px='xl'
                mt='lg'
                radius='xl'
                color='primary'
                disabled={!canContinue}
                loading={updatePaymentMethodMutation.isPending}
                fullWidth
              >
                {cart?.total === 0
                  ? "Continue to Review"
                  : selectedPaymentMethod
                  ? "Use this payment method"
                  : "Continue to Review"}
              </Button>
            </Card.Section>
          )}
        </Card>
      </div>
    </ResponsiveModal>
  )
}

export default BuyNowPaymentModal
