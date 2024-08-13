"use client"
import { Anchor } from "@mantine/core"
import type { FC } from "react"

interface ShippingDetailProps {}

const ShippingDetail: FC<ShippingDetailProps> = () => {
  return (
    <div className=' py-4'>
      <h2 className='text-lg md:text-xl font-bold'>Shipping Address</h2>
      <div className='flex items-center justify-between'>
        <div className='text-sm flex flex-col gap-1'>
          <span>King W</span>
          <span>4241 Adams Drive</span>
          <span>{`Sweeny, TX 77878`}</span>
          <span>{`United States`}</span>
          <span>{`+1 281-330-8004`}</span>
        </div>

        <Anchor size='sm'>Change</Anchor>
      </div>
    </div>
  )
}

export default ShippingDetail
