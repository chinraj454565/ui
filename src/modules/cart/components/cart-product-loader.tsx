"use client"

import { ILineItem } from "@/modules/types/cart"
import { Indicator, Skeleton } from "@mantine/core"
import type { FC } from "react"

interface CartProductLoaderProps {
  lineItem?: ILineItem
}

const CartProductLoader: FC<CartProductLoaderProps> = () => {
  return (
    <div className='grid md:grid-cols-[1fr_300px] pt-5 w-full grid-cols-1 p-3'>
      <div className='pr-4 space-y-3'>
        <div className='flex gap-2'>
          <Indicator size={20}>
            <Skeleton className='md:w-[190px] w-[74px] h-[74px] md:h-[190px] rounded-lg' />
          </Indicator>
          <div className='flex flex-col justify-between flex-1'>
            <div>
              <Skeleton height={16} width='70%' className='mb-2' />
              <Skeleton height={14} width='40%' className='mb-3' />
              <Skeleton height={16} width={80} />
            </div>

            <div className='mt-auto hidden lg:flex justify-between items-center'>
              <div className='items-center flex gap-2'>
                <Skeleton height={24} width={40} radius='xl' />
                <Skeleton height={24} width={24} radius='xl' />
              </div>
              <Skeleton height={24} width={100} radius='xl' />
            </div>
          </div>
        </div>
        <div className='mt-auto flex lg:hidden justify-between items-center'>
          <div className='items-center flex gap-2'>
            <Skeleton height={24} width={40} radius='xl' />
            <Skeleton height={24} width={24} radius='xl' />
          </div>
          <Skeleton height={24} width={100} radius='xl' />
        </div>
      </div>
    </div>
  )
}

export default CartProductLoader
