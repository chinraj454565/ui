import { Button, Divider } from "@mantine/core"
import Image from "next/image"
import Link from "next/link"
import type { FC } from "react"
import { FaChevronRight } from "react-icons/fa"
import { GoCheckCircle } from "react-icons/go"

interface OrderSuccessTemplateProps {}

const OrderSuccessTemplate: FC<OrderSuccessTemplateProps> = () => {
  return (
    <>
      <div className='container'>
        <div className='bg-secondary p-4 rounded-md'>
          <div className='bg-white rounded-md p-4'>
            <div className='grid md:grid-cols-[1fr_300px] gap-4'>
              <div className=''>
                <div className='flex flex-col gap-2'>
                  <div className='flex gap-2 items-center'>
                    <GoCheckCircle className='text-3xl bg-green-600 text-white drop-shadow-xl rounded-full' />
                    <p className='text-lg  font-medium text-green-600'>
                      Order Placed, Thank You
                    </p>
                  </div>
                  <p className='text-xs font-medium'>
                    Confirmation will be sent to your email.
                  </p>
                  {/* <p className='text-xs font-medium'>
                    Shipping to tomojit bose, 5/2 N.C banerjee Road Baidyabati
                    hooghly, Baidyabati, West Bengal, 712222, India
                  </p> */}
                  <Divider />
                  <div className='max-w-lg flex justify-between'>
                    {/* <div className='flex flex-col gap-1'>
                      <p className='text-sm font-bold'>Sunday, 4 Feb</p>
                      <p className='text-xs'>Delivery Date</p>
                    </div> */}
                    <div className='w-10 h-10'>
                      <Image
                        src='/review-img.jpeg'
                        className='w-full h-full'
                        alt='delivery'
                        width={40}
                        height={40}
                      />
                    </div>
                  </div>
                  <div className='mt-3'>
                    <Button
                      px='0'
                      component={Link}
                      href='/'
                      size='compact-xs'
                      variant='subtle'
                      rightSection={<FaChevronRight size='10' />}
                    >
                      Continue Shopping
                    </Button>
                  </div>
                </div>
              </div>
              <Image
                src='/wheel.png'
                className='w-full h-full object-cover'
                alt='review'
                width={300}
                height={300}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default OrderSuccessTemplate
