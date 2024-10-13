"use client"

import { api } from "@/api"
import { useCartManager } from "@/modules/cart/queries/use-cart-manager"
import { Anchor, Button, Card, Divider, Radio, TextInput } from "@mantine/core"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import Image from "next/image"
import { useState, type FC } from "react"
import { CiLock } from "react-icons/ci"
import { FaChevronRight } from "react-icons/fa"
import { HiPlus } from "react-icons/hi2"
import { IoAdd } from "react-icons/io5"
import { toast } from "react-toastify"

const cards = [
  {
    name: "Visa",
    icon: "/payments/visa.svg",
  },
  {
    name: "Mastercard",
    icon: "/payments/mastercard.svg",
  },
  {
    name: "American Express",
    icon: "/payments/americanExpress.svg",
  },
  {
    name: "Discover",
    icon: "/payments/discover.svg",
  },
]

interface PaymentMethodProps {}

const PaymentMethod: FC<PaymentMethodProps> = () => {
  const { cart, setPaymentMethod } = useCartManager()
  const queryClient = useQueryClient()
  const updatePaymentMethodMutation = useMutation({
    mutationFn: (paymentMethod: "cashOnDelivery" | "card") => {
      return api.cart.updateCartById(cart?.id!!, {
        payment_method: paymentMethod,
      })
    },
    onSuccess: (_, variables) => {
      setPaymentMethod(variables)
      toast.success("Payment method updated successfully")
      queryClient.invalidateQueries({ queryKey: ["cart"] })
    },
  })
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<
    "cashOnDelivery" | null
  >(null)
  const [isEditing, setIsEditing] = useState(true)
  return (
    <div className=' py-4'>
      <div className='flex justify-between items-center'>
        <h2 className='text-lg md:text-xl font-bold'>Payment Method</h2>
        <div className='flex items-center gap-2'>
          <CiLock size={20} />
          <p className='text-sm'>Secured</p>
        </div>
      </div>

      <Card className='shadow-card my-3'>
        <div>
          <h2 className='text-lg font-semibold'>Your available balance</h2>
          <Divider className='my-3' />
          <div className='grid md:grid-cols-2 mb-2 gap-4'>
            <p className='text-sm'>Beauty Barn Reward 200 points unavailable</p>
            <p className='text-xs'>
              You have reached the monthly usage limit of 10,000 of your money
              in BeautyBarn Reward balance.{" "}
              <Anchor className='text-xs'>Details</Anchor>
            </p>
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
          {!isEditing && (
            <div className='flex justify-between items-center'>
              <p className='capitalize font-semibold'>
                {selectedPaymentMethod}
              </p>
              <Anchor
                onClick={() => setIsEditing(true)}
                variant='subtle'
                px='0'
              >
                Change
              </Anchor>
            </div>
          )}
          {isEditing && (
            <div>
              <Radio.Group
                value={selectedPaymentMethod}
                onChange={(value) => {
                  setSelectedPaymentMethod(value as "cashOnDelivery" | null)
                }}
                className='mt-6'
              >
                <div className='space-y-5 border-b pb-5'>
                  <Radio
                    value='card'
                    label={
                      <div className='flex flex-col gap-2'>
                        <p className=' font-bold'>Credit or Debit Card</p>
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
                        <p className=' font-bold'>Cash on Delivery</p>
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
                  onClick={() => {
                    setIsEditing(false)
                    updatePaymentMethodMutation.mutate(
                      selectedPaymentMethod as "cashOnDelivery" | "card"
                    )
                  }}
                  px='xl'
                  mt='lg'
                  radius='xl'
                  color='primary'
                >
                  Use this payment method
                </Button>
              </Card.Section>
            </div>
          )}
        </div>
      </Card>
    </div>
  )
}

export default PaymentMethod
