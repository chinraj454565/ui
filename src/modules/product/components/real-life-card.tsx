import { Modal } from "@mantine/core"
import { useDisclosure } from "@mantine/hooks"
import Image from "next/image"
import type { FC } from "react"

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
        <div className='absolute top-0 left-0 w-full'></div>
      </div>
    </>
  )
}

export default RealLifeCard
