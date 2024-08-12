"use client"

import FloatingLabelInput from "@/components/common/floating-label-input"
import { Button, Radio } from "@mantine/core"
import Image from "next/image"
import type { FC } from "react"
import { CiLock } from "react-icons/ci"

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
  return (
    <div className=' py-4'>
      <div className='flex justify-between items-center'>
        <h2 className='text-xl md:text-2xl font-bold'>Payment Method</h2>
        <div className='flex items-center gap-2'>
          <CiLock size={20} />
          <p className='text-sm'>Secured</p>
        </div>
      </div>

      <Radio.Group className='mt-6'>
        <div className='space-y-5 border-b pb-5'>
          <Radio
            value='free'
            classNames={{
              body: "items-center",
            }}
            label={
              <div className='flex items-center gap-2'>
                <Image
                  src='https://upload.wikimedia.org/wikipedia/commons/8/89/Razorpay_logo.svg'
                  alt='Razorpay'
                  className='border p-2 rounded'
                  width={60}
                  height={40}
                />
                <p className=' font-bold'>Pay with Razorpay</p>
              </div>
            }
          />
          <Radio
            value='card'
            classNames={{
              body: "items-center",
            }}
            label={
              <div className='flex items-center gap-2'>
                <p className=' font-bold'>Pay with Debit or Credit Card</p>
                <div className='grid grid-cols-4 gap-1'>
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
              </div>
            }
          />
          <div className='ml-5'>
            <div className='grid grid-cols-4 gap-1'>
              <FloatingLabelInput
                label='Card Number'
                placeholder='1234 5678 9012 3456'
                containerClassName='col-span-2'
              />
            </div>
          </div>
        </div>
      </Radio.Group>

      <Button px='xl' mt='lg' radius='xl' color='primary'>
        Save & Continue
      </Button>
    </div>
  )
}

export default PaymentMethod
