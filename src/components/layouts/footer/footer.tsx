"use client"
import OImage from "@/modules/common/components/o-image"
import { useStoreSetting } from "@/providers/store-setting-provider"
import type { FC } from "react"

interface FooterProps {}

const Footer: FC<FooterProps> = () => {
  const { logo } = useStoreSetting()
  return (
    <div className='bg-[#F3F3F3] p-4 pb-14 md:pb-4 text-black'>
      <div className='container'>
        <div className='grid grid-cols-3 gap-6'>
          <div>
            <OImage
              src={logo}
              alt='logo'
              width={1000}
              height={1000}
              className='w-full h-full object-contain'
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Footer
