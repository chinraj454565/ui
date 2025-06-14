"use client"
import { FC, useState, useMemo, useCallback } from "react"
import { Button, Card, Text, Divider, Radio, Loader } from "@mantine/core"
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
  const { cart, isLoading: isCartLoading } = useCartManager()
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

  const handlePaymentMethodChange = useCallback((value: string) => {
    setSelectedPaymentMethod(value as PaymentMethod)
  }, [])

  const handleUsePaymentMethod = useCallback(async () => {
    if ((cart?.total ?? 0) === 0) {
      onPaymentComplete()
    } else if (selectedPaymentMethod && cart?.id) {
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

  const [loadingState, setLoadingState] = useState(false)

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
        <Card className='shadow-card'>
          <div>
            <div className='flex items-end justify-between mb-1'>
              <h2 className='text-lg md:text-xl font-semibold text-gray-900'>
                Your available balance
              </h2>
              <div className='text-right'>
                <p className='text-sm md:text-base font-medium text-gray-700'>
                  {Math.max(0, availableBalance)} points
                </p>
                <p className='text-xs md:text-sm text-gray-500'>
                  ₹{Math.max(0, Math.floor(availableBalance / 10))}
                </p>
              </div>
            </div>
            <Divider className='my-3' />

            {/* Reward Points Form */}
            <RewardPointsForm
              autoApplyPoints
              onLoading={(loading) => setLoadingState(true)}
              onLoaded={(loaded) => setLoadingState(false)}
            />

            {/* Coupon Code Section */}
            <div className='mt-6'>
              <p className='text-sm md:text-base font-semibold mb-3 text-gray-900'>
                Gift cards, Vouchers & Promotional codes
              </p>
              <DiscountForm />
            </div>

            <div className='mt-6'>
              <h2 className='text-lg font-semibold'>Payment Method</h2>
              <Divider className='my-3' />

              {cart &&
                !isCartLoading &&
                !loadingState &&
                (cart?.total ?? 0) === 0 && (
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

              <div>
                {isCartLoading || loadingState ? (
                  <div className='space-y-5 pb-1 animate-pulse'>
                    {[1, 2].map((i) => (
                      <div key={i} className='flex gap-2'>
                        <div className='w-4 h-4 bg-gray-200 rounded-full'></div>
                        <div className='flex-1'>
                          <div className='h-5 bg-gray-200 rounded w-48 mb-2'></div>
                          <div className='h-4 bg-gray-200 rounded w-64'></div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <Radio.Group
                    value={selectedPaymentMethod || undefined}
                    onChange={handlePaymentMethodChange}
                    className='mt-6'
                  >
                    <div className='space-y-5 pb-1'>
                      {AVAILABLE_PAYMENT_METHODS.map((method) => (
                        <Radio
                          key={method.value}
                          value={method.value}
                          label={
                            <div className='flex flex-col gap-2'>
                              <p className='font-bold'>{method.label}</p>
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
                )}
              </div>
            </div>
          </div>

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
                  ? "Continue"
                  : selectedPaymentMethod
                  ? "Use this payment method"
                  : "Continue"}
              </Button>
            </Card.Section>
          )}
        </Card>
      </div>
    </ResponsiveModal>
  )
}

export default BuyNowPaymentModal
