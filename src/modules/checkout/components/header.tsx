"use client"

import Link from "next/link"
import type { FC } from "react"
import { useStoreSetting } from "@/providers/store-setting-provider"
import OImage from "@/modules/common/components/o-image"

interface CheckoutHeaderProps {}

const CheckoutHeader: FC<CheckoutHeaderProps> = () => {
  const { title, logo } = useStoreSetting()
  return (
    <div className='h-[92px] shadow-card flex items-center justify-center'>
      <Link href='/'>
        <OImage
          src={logo || "/logo.png"}
          alt={title}
          className='max-w-[120px] md:max-w-[200px] object-contain max-h-[50px]'
          width={200}
          height={100}
        />
      </Link>
    </div>
  )
}

export default CheckoutHeader
