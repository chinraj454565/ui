"use client"

import { useCartMutations } from "@/modules/cart/mutations/use-cart-mutations"
import { useCartManager } from "@/modules/cart/queries/use-cart-manager"
import { useCustomerRewardPoints } from "@/modules/common/hooks/use-customer-reward-points"
import { getPaymentMethod } from "@/modules/core/lib/payment"
import { ICart } from "@/modules/types/cart"
import { Anchor, Button, Card, Divider, Radio } from "@mantine/core"
import Image from "next/image"
import { FC, useCallback, useEffect, useMemo } from "react"
import { CiLock } from "react-icons/ci"
import { toast } from "react-toastify"
import RewardPointForm from "../forms/reward-points/form"
import { useCheckout } from "../providers/checkout-provider"
import { useCheckoutStore } from "../store/use-checkout-store"

type PaymentMethodType = ICart["paymentMethod"]

const cards = [
  { name: "Visa", icon: "/payments/visa.svg" },
  { name: "Mastercard", icon: "/payments/mastercard.svg" },
  { name: "American Express", icon: "/payments/americanExpress.svg" },
  { name: "Discover", icon: "/payments/discover.svg" },
]

const PaymentMethod: FC = () => {
  const { cart } = useCartManager()
  const { paymentMethodSelected, setPaymentMethodSelected } = useCheckout()
  const { updatePaymentMethodMutation } = useCartMutations(cart?.id)
  const {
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
    if (selectedPaymentMethod) {
      updatePaymentMethodMutation
        .mutateAsync(selectedPaymentMethod)
        .then(() => {
          setPaymentMethodSelected(selectedPaymentMethod)
          setCurrentStep("review")
          setEditingPaymentMethod(false)
          toast.success("Payment method updated successfully")
        })
        .catch((error) => {
          console.error("Error updating payment method:", error)
          toast.error("Failed to update payment method")
        })
    }
  }, [
    selectedPaymentMethod,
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

  useEffect(() => {
    if (cart?.paymentMethod) {
      setSelectedPaymentMethod(cart.paymentMethod)
      setCurrentStep("review")
    }
  }, [cart?.paymentMethod, setCurrentStep, setSelectedPaymentMethod])

  const rewardPoints = useCustomerRewardPoints()

  const renderPaymentMethodText = (method: PaymentMethodType) => {
    switch (method) {
      case "cashOnDelivery":
        return "Cash on Delivery"
      case "phonepe":
        return "Phonepe"
      case "ccavenue":
        return "Credit/Debit Card (CCAvenue)"
      case "card":
        return "Credit/Debit Card"
      default:
        return ""
    }
  }

  const availableBalance =
    parseInt(rewardPoints.toString()) - (cart?.rewardPointsApplied || 0)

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
                  {parseInt(availableBalance.toString())} (₹
                  {parseInt(
                    (parseInt(availableBalance.toString()) / 10).toString()
                  ).toString()}
                  )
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
                      <Radio
                        value='ccavenue'
                        label={
                          <div className='flex flex-col gap-2'>
                            <p className='font-bold'>
                              Credit/Debit Card (CCAvenue)
                            </p>
                            {renderCardOptions}
                            <p className='text-xs'>
                              Secure payments via CCAvenue. All major cards
                              accepted.
                            </p>
                          </div>
                        }
                      />

                      <Radio
                        value='phonepe'
                        label={
                          <div className='flex flex-col gap-2'>
                            <p className='font-bold'>UPI</p>
                            <p className='text-xs'>
                              Pay using UPI.{" "}
                              {/* <Anchor className='text-xs'>Know More</Anchor> */}
                            </p>
                          </div>
                        }
                      />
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
                        Use this payment method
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
