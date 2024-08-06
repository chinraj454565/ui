import { Avatar, Modal, Text } from "@mantine/core"
import { useDisclosure } from "@mantine/hooks"
import Image from "next/image"
import type { FC } from "react"
import { CiHeart } from "react-icons/ci"

interface RealLifeCardProps {}

const RealLifeCard: FC<RealLifeCardProps> = () => {
  const [opened, { open, close }] = useDisclosure(false)
  return (
    <>
      <Modal opened={opened} onClose={close}></Modal>
      <div
        className='w-full h-full relative hover:-translate-y-1 rounded overflow-hidden transition-all duration-300 aspect-square
        bg-real-life-card
      '
      >
        <Image
          src='/review-img.jpeg'
          alt='review-img'
          width={100}
          className='w-full h-full object-cover'
          height={100}
        />
        <div className='absolute top-0 left-0 w-full flex items-center justify-between px-2 py-2'>
          <p className='text-white text-xs font-semibold'>averystalla</p>
          <Image
            src='https://www.sephora.com/img/ufe/icons/community-gallery.svg'
            alt='community-gallery'
            width={15}
            height={15}
          />
        </div>
        <div className='absolute bottom-0 left-0 w-full flex  items-center justify-between px-2 py-2'>
          <div className='flex flex-col  gap-2'>
            <div>
              <Avatar.Group>
                <Avatar size='sm' src='/review-img.jpeg' />
                <Avatar size='sm' src='/review-img.jpeg' />
                <Avatar size='sm' src='/review-img.jpeg' />
              </Avatar.Group>
              <p className='text-xs text-white '>9 products</p>
            </div>
            <Text truncate w={140} className='text-xs text-white font-light'>
              Went to NYC Sephora! There was a sol de Janerio
            </Text>
          </div>
          <button className='self-end'>
            <CiHeart className='w-6 h-6 text-white' />
            <p className='text-xs text-white font-light'>123</p>
          </button>
        </div>
      </div>
    </>
  )
}

export default RealLifeCard
