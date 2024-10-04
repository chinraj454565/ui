import { IUserList } from "@/modules/types/user-list"
import { ActionIcon, Button } from "@mantine/core"
import Image from "next/image"
import Link from "next/link"
import type { FC } from "react"
import { IoHeartOutline } from "react-icons/io5"

interface WishlistProductProps {
  wishList: IUserList
}

const WishlistProduct: FC<WishlistProductProps> = ({ wishList }) => {
  return (
    <div className='grid lg:grid-cols-[1fr_13%_25%] sm:grid-cols-[1fr_13%] grid-cols-[1fr] justify-between pt-5'>
      <div className='flex-1'>
        <Link href={`/product/hi`} className='group flex gap-2 items-center'>
          <div className='w-[97px] relative h-[97px]'>
            <Image
              src='/review-img.jpeg'
              alt='product'
              className='w-full h-full object-cover'
              width={100}
              height={100}
            />
            <Button
              variant='filled'
              color='primary'
              size='compact-xs'
              className='absolute bottom-0 left-0 right-0 w-full  hidden group-hover:block transition-opacity duration-300'
            >
              Quick Look
            </Button>
          </div>
          <div>
            <p className='text-sm font-bold '>Summer Fridays</p>

            <div className='mt-2 group-hover:underline'>
              <p className='text-sm'>Lip Butter Balm for Hydration & Shine</p>
              <p className='text-xs text-gray-400'>
                SIZE .5 oz/ 15 g•ITEM 2495497
              </p>
              <p className='text-xs text-gray-400'>Color: Vanilla Beige</p>
            </div>
          </div>
        </Link>
      </div>
      <div>
        <p className='text-sm font-bold pt-3 lg:pt-0'>$24.00</p>
      </div>
      <div className=' flex lg:justify-end pt-3 lg:pt-0 gap-2'>
        <Button variant='filled'>Add to Basket</Button>
        <ActionIcon size='lg' variant='subtle' color='primary'>
          <IoHeartOutline size={24} />
        </ActionIcon>
      </div>
    </div>
  )
}

export default WishlistProduct
