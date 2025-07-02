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
          <h2 className='text-xl md:text-2xl font-semibold text-gray-800 mb-4'>
            Be the first to know all about us
          </h2>

          {/* Description */}
          <p className='text-gray-600 mb-8 '>
            Stay connected for exclusive offers and latest updates, delivered
            straight to your inbox
          </p>

          {/* Newsletter Form */}
          <form className='flex flex-col sm:flex-row gap-3 max-w-xl mx-auto'>
            <TextInput
              radius='sm'
              className='w-full flex-1'
              type='email'
              placeholder='Enter your Email address'
              required
              size='lg'
              variant='filled'
            />
            <Button type='submit' className='w-[150px]' radius='sm' size='lg'>
              Send
            </Button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default SubscriptionSection
