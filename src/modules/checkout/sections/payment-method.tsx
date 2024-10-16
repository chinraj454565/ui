"use client"

import { api } from "@/api"
import { useSession } from "@/modules/auth/queries/use-session"
import { useCartManager } from "@/modules/cart/queries/use-cart-manager"
import { Anchor, Button, Card, Divider, Radio, TextInput } from "@mantine/core"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import Image from "next/image"
import { useCallback, useMemo, useState, type FC } from "react"
import { CiLock } from "react-icons/ci"
import { FaChevronRight } from "react-icons/fa"
import { HiPlus } from "react-icons/hi2"
import { IoAdd } from "react-icons/io5"
import { toast } from "react-toastify"
import { useCheckoutStore } from "../store/use-checkout-store"

const cards = [
  { name: "Visa", icon: "/payments/visa.svg" },
  { name: "Mastercard", icon: "/payments/mastercard.svg" },
  { name: "American Express", icon: "/payments/americanExpress.svg" },
  { name: "Discover", icon: "/payments/discover.svg" },
]

const PaymentMethod: FC = () => {
  const { cart, setPaymentMethod } = useCartManager()
  const { customer } = useSession()
  const queryClient = useQueryClient()
  const { setPaymentValid, setCurrentStep } = useCheckoutStore()
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<
    "cashOnDelivery" | "card" | null
  >(cart?.payment_method || null)

  const updatePaymentMethodMutation = useMutation({
    mutationFn: (paymentMethod: "cashOnDelivery" | "card") =>
      api.cart.updateCartById(cart?.id!!, { payment_method: paymentMethod }),
    onSuccess: (_, variables) => {
      setPaymentMethod(variables)
      setPaymentValid(true)
      setCurrentStep("review")
      toast.success("Payment method updated successfully")
      queryClient.invalidateQueries({ queryKey: ["cart"] })
    },
  })

  const handlePaymentMethodChange = useCallback((value: string) => {
    setSelectedPaymentMethod(value as "cashOnDelivery" | "card")
  }, [])

  const handleUsePaymentMethod = useCallback(() => {
    if (selectedPaymentMethod) {
      updatePaymentMethodMutation.mutate(selectedPaymentMethod)
    }
  }, [selectedPaymentMethod, updatePaymentMethodMutation])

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

  return (
    <div className='py-4'>
      <div className='flex justify-between items-center'>
        <h2 className='text-lg md:text-xl font-bold'>Payment Method</h2>
        <div className='flex items-center gap-2'>
          <CiLock size={20} />
          <p className='text-sm'>Secured</p>
        </div>
      </div>

      <Card className='shadow-card my-3'>
        <div>
          <div className='flex items-center justify-between'>
            <h2 className='text-lg font-semibold'>Your available balance</h2>
            <p className='text-sm'>
              {customer?.rewardAccount?.points} (₹
              {(customer?.rewardAccount?.points ?? 0) * 0.5})
            </p>
          </div>
          <Divider className='my-3' />
          <div className='grid md:grid-cols-2 mb-2 gap-4'>
            {/* Additional content if needed */}
          </div>
          <form action='' className='flex gap-2 items-center mb-3'>
            <HiPlus size={20} />
            <TextInput />
            <Button variant='default' radius='md'>
              Apply
            </Button>
          </form>
        </div>

        <div>
          <h2 className='text-lg font-semibold'>Payment Method</h2>
          <Divider className='my-3' />
          <div>
            <Radio.Group
              value={selectedPaymentMethod}
              onChange={handlePaymentMethodChange}
              className='mt-6'
            >
              <div className='space-y-5 border-b pb-5'>
                <Radio
                  value='card'
                  label={
                    <div className='flex flex-col gap-2'>
                      <p className='font-bold'>Credit or Debit Card</p>
                      {renderCardOptions}
                      <div className='flex md:items-center flex-col md:flex-row gap-2'>
                        <Button
                          variant='subtle'
                          size='compact-xs'
                          px='0'
                          leftSection={<IoAdd size={20} />}
                          rightSection={<FaChevronRight size={10} />}
                        >
                          Enter Card Details
                        </Button>
                        <p className='text-xs'>
                          Beautybarn Accepts all debit and credit cards
                        </p>
                      </div>
                    </div>
                  }
                />

                <Radio
                  value='cashOnDelivery'
                  label={
                    <div className='flex flex-col gap-2'>
                      <p className='font-bold'>Cash on Delivery</p>
                      <p className='text-xs'>
                        Cash, UPI and Cards accepted.{" "}
                        <Anchor className='text-xs'>Know More</Anchor>
                      </p>
                    </div>
                  }
                />
              </div>
            </Radio.Group>
            <Card.Section className='pb-3 bg-secondary px-3'>
              <Button
                onClick={handleUsePaymentMethod}
                px='xl'
                mt='lg'
                radius='xl'
                color='primary'
                disabled={!selectedPaymentMethod}
              >
                Use this payment method
              </Button>
            </Card.Section>
          </div>
        </div>
      </Card>
    </div>
  )
}

export default PaymentMethod
