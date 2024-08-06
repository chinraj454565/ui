import IconMe from "@/components/icons/icon-me"
import { Avatar, Button, Divider, Rating } from "@mantine/core"
import type { FC } from "react"
import { BiLeftArrow } from "react-icons/bi"
import { IoCheckmark } from "react-icons/io5"

interface ReviewCardProps {}

const ReviewCard: FC<ReviewCardProps> = () => {
  return (
    <div className='flex gap-3 py-3  pb-8'>
      <div className='w-[200px] space-y-3'>
        <Rating value={5} color='black' readOnly />
        <p className='text-xs text-emerald-600 font-light'>Verified Purchase</p>
        <p className='text-gray-500 text-sm'>2h ago</p>
        <div className='flex gap-1 items-center'>
          <IoCheckmark className='text-emerald-600' />
          <p className='text-sm  font-light'>Recommended</p>
        </div>
      </div>
      <div className='flex-1 px-5 pr-10 border-r'>
        <h3 className='font-semibold mb-2 text-sm'>
          A must have in you slick back
        </h3>
        <div className='flex items-center gap-2 mb-2'>
          <Avatar src='https://images.unsplash.com/photo-1623387641784-69f0a320a7d8?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=250&q=80' />
          <p className='text-sm'>Taming Wand</p>
        </div>
        <p className='text-sm mb-4'>
          This is amazing! I have dead hair so I have two strands and they
          always fall out of my ponytail, ever since I got this it helped so
          much. It smells amazing. The bottle is not to small but a good size
          for a on the go retouch
        </p>
        <div className='flex items-center gap-2'>
          <button className='text-sm text-gray-500'>Helpful?</button>
          <Button
            variant='subtle'
            color='black'
            size='compact-xs'
            className='flex text-sm gap-1 items-center'
          >
            <BiLeftArrow className='rotate-90' />
            <p className='text-sm text-gray-500'>(0)</p>
          </Button>
          <Divider orientation='vertical' />
          <Button
            variant='subtle'
            color='black'
            size='compact-xs'
            className='flex text-sm gap-1 items-center'
          >
            <BiLeftArrow className='-rotate-90' />
            <p className='text-sm text-gray-500'>(0)</p>
          </Button>
        </div>
      </div>
      <div className='w-[320px]'>
        <div className='px-2'>
          <div className='flex gap-3'>
            <IconMe className='w-8 h-8' />
            <div>
              <p className='text-sm font-semibold'>Millieisurbae</p>
              <p className='font-light text-sm'>
                Brown eyes, blonde hair, Light skin tone, Oily skin
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ReviewCard
