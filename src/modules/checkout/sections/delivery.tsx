"use client"

import { Anchor, Box, Button, Radio } from "@mantine/core"
import type { FC } from "react"
import { HiInformationCircle } from "react-icons/hi2"

interface DeliveryProps {}

const Delivery: FC<DeliveryProps> = () => {
  return (
    <div className=' py-4'>
      <h2 className='text-xl md:text-2xl font-bold'>Shipping</h2>
      <Box p='sm' mt='lg' className='rounded-sm bg-secondary gap-3 flex'>
        <HiInformationCircle className='w-7 h-7 text-gray-400' />
        <p className='text-sm'>
          We’ve updated our shipping calculations to make them more accurate and
          give you a better idea of when your package will arrive.{" "}
          <Anchor className='text-sm text-blue-500' href='/'>
            Got it.
          </Anchor>
        </p>
      </Box>

      <Radio.Group className='mt-6'>
        <div className='space-y-5 border-b pb-5'>
          <Radio
            value='free'
            label={
              <div className='flex flex-col'>
                <p className='font-bold'>FREE - Standard</p>
                <p className='text-emerald-600 font-bold'>
                  Delivery by Mon, Aug 12
                </p>
              </div>
            }
          />
          <div className='space-y-5 divide-y'>
            <Radio
              value='business'
              className='pt-5'
              label={
                <div className='flex flex-col'>
                  <p className='font-bold'>$12.95 - 2 Business Day</p>
                  <p className='text-emerald-600 font-bold'>
                    Delivery On Tue, Aug 13
                  </p>
                </div>
              }
            />
            <Radio
              value='expedited'
              className='pt-5'
              label={
                <div className='flex flex-col'>
                  <p className='font-bold'>$16.95 - Expedited</p>
                  <p className='text-emerald-600 font-bold'>
                    Delivery On Mon, Aug 12
                  </p>
                </div>
              }
            />
            <Radio
              value='priority'
              className='pt-5 '
              label={
                <div className='flex flex-col'>
                  <p className='font-bold'>$8.95 - USPS Priority</p>
                  <p className='text-emerald-600 font-bold'>
                    Delivery By Mon, Aug 12
                  </p>
                </div>
              }
            />
          </div>
        </div>
      </Radio.Group>

      <Button px='xl' mt='lg' radius='xl' color='primary'>
        Save & Continue
      </Button>
    </div>
  )
}

export default Delivery
