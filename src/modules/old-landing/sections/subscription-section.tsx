"use client"
import { Button, TextInput } from "@mantine/core"
import type { FC } from "react"

interface SubscriptionSectionProps {}

const SubscriptionSection: FC<SubscriptionSectionProps> = () => {
  return (
    <div className='bg-white pb-20 pt-10'>
      <div className='container mx-auto px-4'>
        <div className='max-w-5xl mx-auto text-center'>
          {/* Heading */}
          <h2 className='text-lg sm:text-xl md:text-2xl font-semibold text-gray-800 mb-3'>
            Be the first to know all about us
          </h2>

          {/* Description */}
          <p className='text-sm sm:text-base text-gray-600 mb-6'>
            Stay connected for exclusive offers and latest updates, delivered
            straight to your inbox
          </p>

          {/* Newsletter Form */}
          <form className='flex flex-col sm:flex-row gap-3 max-w-xl mx-auto w-full px-2 sm:px-0'>
            <TextInput
              radius='sm'
              className='w-full flex-1 text-sm'
              type='email'
              placeholder='Enter your Email address'
              required
              size='md'
              variant='filled'
            />
            <Button
              type='submit'
              className='w-full sm:w-[150px] text-white bg-[#7c2d35] hover:bg-[#641f27]'
              radius='sm'
              size='md'
            >
              Send
            </Button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default SubscriptionSection
