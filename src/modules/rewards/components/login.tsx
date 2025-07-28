"use client"

import SignedOut from "@/modules/auth/components/signed-out"
import { useAuthModalStore } from "@/modules/auth/store"
import OImage from "@/modules/common/components/o-image"
import { useStoreSetting } from "@/providers/store-setting-provider"
import { Divider } from "@mantine/core"
import { FaAngleRight } from "react-icons/fa6"

export default function LoginSection() {
  const { setCurrentView } = useAuthModalStore()
  const { title, logo } = useStoreSetting()

  return (
    <div className="px-1">

    <SignedOut>
      <div className='container bg-[#F5EDFF] rounded-md mt-6  md:px-1 '>
        <div
          onClick={() => setCurrentView("sign-in-email")}
          className='bg-transparent flex items-center cursor-pointer px-1 md:px-2 py-4 text-sm'
        >
          <OImage
            src={logo || "/logo.png"}
            alt={title}
            className='max-w-[100px] object-contain max-h-[40px] my-auto'
            width={80}
            height={40}
          />
          <Divider
            orientation='vertical'
            className='mx-2'
            styles={{
              root: {
                backgroundColor: "black",
                width: "1px",
              },
            }}
          />
          <span className='text-sm'>Login and earn 1000 points</span>
          <span className='flex ms-auto text-primary items-center text-sm'>
            Login
            <FaAngleRight className='ml-1 text-sm' />
          </span>
        </div>
      </div>
    </SignedOut>
    </div>
  )
}
