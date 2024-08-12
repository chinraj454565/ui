import { IconCard } from "@/components/icons"
import { useAuthModalStore } from "@/modules/auth/store"
import { Button, TextInput } from "@mantine/core"
import Image from "next/image"
import type { FC } from "react"
import { FaChevronRight } from "react-icons/fa"

interface BeautyInsiderBenefitsProps {}

const BeautyInsiderBenefits: FC<BeautyInsiderBenefitsProps> = () => {
  const { setCurrentView } = useAuthModalStore()
  return (
    <div className='bg-secondary p-4 rouned-lg flex flex-col gap-4'>
      <div>
        <h1 className='font-bold text-xl'>Beauty Insider Benefits</h1>
        <p className='text-sm'>
          <button
            className='text-primary'
            onClick={() => setCurrentView("sign-in-email")}
          >
            Sign in
          </button>{" "}
          to see your points and redeem rewards.
        </p>
      </div>
      <div className='bg-white rounded divide-y'>
        <div className=' p-3  flex gap-2'>
          <div className='w-[32px] h-[32px]'>
            <IconCard size={32} />
          </div>
          <div className='flex flex-col gap-1'>
            <p className='font-bold'>The BeautyBarn Credit Card Program</p>
            <p className='text-xs'>
              Save ₹18 on this order when you open and use either BeautyBarn
              Credit Card today*
            </p>
            <p className='text-xs text-gray-400'>
              *Subject to credit approval. Exclusions apply.
            </p>
            <div className='max-w-28'>
              <Button variant='outline' color='primary' radius='xl'>
                Get Details
              </Button>
            </div>
          </div>
        </div>
        <div className=' p-3  flex gap-2'>
          <div className='flex flex-1 gap-2 items-center'>
            <div className='w-[32px] h-[32px]'>
              <Image
                src={"/icons/add_samples.svg"}
                width={32}
                className='w-[32px] h-[32px]'
                height={32}
                alt='icon'
              />
            </div>
            <div className='flex flex-col flex-1'>
              <p className='font-bold'>Add upto 2 Free Samples</p>
              <p className='text-xs -mt-1'>0 of 2 added to Get It Shipped</p>
            </div>
            <div>
              <FaChevronRight />
            </div>
          </div>
        </div>
      </div>
      <div className='bg-white rounded p-3'>
        <p className='text-blue-500 text-xs'>View Featured offers</p>
        <div className='flex gap-2 mt-3'>
          <TextInput placeholder='Promo Code' type='text' className='flex-1' />
          <Button color='primary' radius='xl'>
            Apply
          </Button>
        </div>
      </div>
    </div>
  )
}

export default BeautyInsiderBenefits
