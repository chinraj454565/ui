"use client"

import { useCartMutations } from "@/modules/cart/mutations/use-cart-mutations"
import { useCartManager } from "@/modules/cart/queries/use-cart-manager"
import { useCustomerRewardPoints } from "@/modules/common/hooks/use-customer-reward-points"
import { getPaymentMethod } from "@/modules/core/lib/payment"
import { ICart } from "@/modules/types/cart"
import { Anchor, Button, Card, Divider, Radio } from "@mantine/core"
import Image from "next/image"
import { FC, useCallback, useEffect, useMemo, useRef } from "react"
import { CiLock } from "react-icons/ci"
import { toast } from "react-toastify"
import RewardPointForm from "../forms/reward-points/form"
import { useCheckout } from "../providers/checkout-provider"
import {
  useCheckoutStore,
  type PaymentMethod,
} from "../store/use-checkout-store"

type PaymentMethodType = ICart["paymentMethod"]

const cards = [
  { name: "Visa", icon: "/payments/visa.svg" },
  { name: "Mastercard", icon: "/payments/mastercard.svg" },
  { name: "American Express", icon: "/payments/americanExpress.svg" },
  { name: "Discover", icon: "/payments/discover.svg" },
]

// Define available payment methods (excluding null)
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
  // Add other payment methods when they become available
  // {
  //   value: "phonepe",
  //   label: "UPI (PhonePe)",
  //   description: "Pay using UPI via PhonePe"
  // },
  // {
  //   value: "cashOnDelivery",
  //   label: "Cash on Delivery",
  //   description: "Pay when your order is delivered"
  // }
]

const PaymentMethod: FC = () => {
  const { cart } = useCartManager()
  const { setPaymentMethodSelected } = useCheckout()
  const { updatePaymentMethodMutation } = useCartMutations(cart?.id)

  const {
    currentStep,
    setCurrentStep,
    editingPaymentMethod,
    setEditingPaymentMethod,
    selectedPaymentMethod,
    setSelectedPaymentMethod,
  } = useCheckoutStore()

  const handlePaymentMethodChange = useCallback(
    (value: string) => {
      setSelectedPaymentMethod(value as PaymentMethodType)
    },
    [setSelectedPaymentMethod]
  )

  const handleUsePaymentMethod = useCallback(() => {
    if (selectedPaymentMethod && cart?.id) {
      console.log(
        "Attempting to update payment method for cart:",
        cart.id,
        "to",
        selectedPaymentMethod
      )

      // Ensure we're using the correct cart ID
      updatePaymentMethodMutation
        .mutateAsync(selectedPaymentMethod)
        .then((response) => {
          console.log("Payment method update response:", response)
          setPaymentMethodSelected(selectedPaymentMethod)
          setCurrentStep("review")
          setEditingPaymentMethod(false)
          toast.success("Payment method updated successfully")
        })
        .catch((error) => {
          console.error("Error updating payment method:", error)
          toast.error("Failed to update payment method")
        })
    } else {
      console.error(
        "Cannot update payment method: missing cart ID or payment method",
        {
          cartId: cart?.id,
          selectedPaymentMethod,
        }
      )
      toast.error("Cannot update payment method: cart information is missing")
    }
  }, [
    selectedPaymentMethod,
    cart?.id,
    updatePaymentMethodMutation,
    setCurrentStep,
    setEditingPaymentMethod,
    setPaymentMethodSelected,
  ])

  const renderCardOptions = useMemo(
    () => (
      <div className='grid grid-cols-4 gap-1 max-w-[200px]'>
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

  // Memoize payment methods to prevent unnecessary re-renders
  const paymentMethods = useMemo(() => AVAILABLE_PAYMENT_METHODS, [])

  // Track if we've already attempted auto-selection for this cart
  const autoSelectionAttempted = useRef<string | null>(null)

  // Initialize payment method selection
  useEffect(() => {
    if (!cart) return

    // If cart already has a payment method, sync it with local state
    if (cart.paymentMethod && selectedPaymentMethod !== cart.paymentMethod) {
      setSelectedPaymentMethod(cart.paymentMethod)
    }

    // If no payment method is selected locally, select the first available one
    if (!selectedPaymentMethod && paymentMethods.length > 0) {
      setSelectedPaymentMethod(paymentMethods[0].value)
    }
  }, [cart, paymentMethods, selectedPaymentMethod, setSelectedPaymentMethod])

  // Auto-select single payment method
  useEffect(() => {
    if (
      !cart?.id ||
      cart.paymentMethod || // Already has payment method
      paymentMethods.length !== 1 || // Not exactly one payment method
      updatePaymentMethodMutation.isPending || // Already processing
      autoSelectionAttempted.current === cart.id // Already attempted for this cart
    ) {
      return
    }

    const defaultMethod = paymentMethods[0].value
    autoSelectionAttempted.current = cart.id

    // Automatically update the cart with the only available payment method
    updatePaymentMethodMutation
      .mutateAsync(defaultMethod)
      .then(() => {
        setPaymentMethodSelected(defaultMethod)
        // No toast message - silent auto-selection
      })
      .catch((error) => {
        console.error("Error auto-selecting payment method:", error)
        autoSelectionAttempted.current = null
      })
  }, [
    cart?.id,
    cart?.paymentMethod,
    paymentMethods,
    updatePaymentMethodMutation,
    setPaymentMethodSelected,
  ])

  // Handle step progression
  useEffect(() => {
    if (cart?.paymentMethod && currentStep !== "review") {
      setCurrentStep("review")
    }
  }, [cart?.paymentMethod, currentStep, setCurrentStep])

  const customerRewardPoints = useCustomerRewardPoints()

  const availableBalance =
    customerRewardPoints - (cart?.rewardPointsApplied || 0)

  return (
    <div className='py-4'>
      <div className='flex justify-between items-center'>
        <h2 className='text-lg md:text-xl font-bold'>Payment Method</h2>
        <div className='flex items-center gap-2'>
          {cart?.paymentMethod && !editingPaymentMethod && (
            <p>{getPaymentMethod(cart.paymentMethod)}</p>
          )}
          {cart?.paymentMethod && (
            <Anchor
              className='text-sm'
              onClick={() => {
                setEditingPaymentMethod(!editingPaymentMethod)
                if (!editingPaymentMethod) {
                  // When starting to edit, set the current payment method
                  setSelectedPaymentMethod(cart.paymentMethod)
                } else {
                  // When canceling, reset to cart's payment method
                  setSelectedPaymentMethod(cart.paymentMethod)
                }
              }}
            >
              {editingPaymentMethod ? "Cancel" : "Change"}
            </Anchor>
          )}
          <CiLock size={20} />
          <p className='text-sm'>Secured</p>
        </div>
      </div>

      {!editingPaymentMethod && cart?.paymentMethod ? (
        <p className='mt-2'>{getPaymentMethod(cart.paymentMethod)}</p>
      ) : (
        <>
          <Card className='shadow-card my-3'>
            <div>
              <div className='flex items-center justify-between'>
                <h2 className='text-lg font-semibold'>
                  Your available balance
                </h2>
                <p className='text-sm'>
                  {Math.max(0, availableBalance)} (₹
                  {Math.max(0, Math.floor(availableBalance / 10))})
                </p>
              </div>
              <Divider className='my-3' />

              <RewardPointForm />

              <div>
                <h2 className='text-lg font-semibold'>Payment Method</h2>
                <Divider className='my-3' />
                <div>
                  <Radio.Group
                    value={selectedPaymentMethod || undefined}
                    onChange={handlePaymentMethodChange}
                    className='mt-6'
                  >
                    <div className='space-y-5 border-b pb-5'>
                      {paymentMethods.map((method) => (
                        <Radio
                          key={method.value}
                          value={method.value}
                          label={
                            <div className='flex flex-col gap-2'>
                              <p className='font-bold'>{method.label}</p>
                              {method.value === "ccavenue" && renderCardOptions}
                              <p className='text-xs'>{method.description}</p>
                            </div>
                          }
                        />
                      ))}
                    </div>
                  </Radio.Group>

                  {selectedPaymentMethod && (
                    <Card.Section className='pb-3 bg-secondary px-3'>
                      <Button
                        onClick={handleUsePaymentMethod}
                        px='xl'
                        mt='lg'
                        radius='xl'
                        color='primary'
                        disabled={!selectedPaymentMethod}
                        loading={updatePaymentMethodMutation.isPending}
                        fullWidth
                      >
                        {paymentMethods.length === 1 && !cart?.paymentMethod
                          ? "Continue to Review"
                          : cart?.paymentMethod && editingPaymentMethod
                          ? "Update Payment Method"
                          : "Use this payment method"}
                      </Button>
                    </Card.Section>
                  )}
                </div>
              </div>
            </div>
          </Card>
        </>
      )}
    </div>
  )
}

export default PaymentMethod
