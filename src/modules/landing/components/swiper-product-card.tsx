import { cn } from "@/libs/cn"
import { Card } from "@mantine/core"
import Image from "next/image"
import Link from "next/link"
import type { FC } from "react"
import { FaCaretRight } from "react-icons/fa"

interface SwiperProductCardProps {
  image: string
  title: string
  description: string
  price: string
  link: string
  isClean?: boolean
  color?: string
}

const SwiperProductCard: FC<SwiperProductCardProps> = ({
  image,
  title,
  description,
  price,
  link,
  isClean = false,
  color,
}) => {
  return (
    <Card className={cn("w-full p-0 h-full", color)}>
      <Card.Section className='w-full m-0 p-0'>
        <Image
          unoptimized
          src={image}
          className='w-full h-full'
          alt={title}
          width={150}
          height={100}
        />
      </Card.Section>

      <div className='md:p-4 p-2 flex flex-col gap-1 md:gap-2'>
        <p className='text-sm md:text-base font-bold'>{title}</p>
        <p className='text-xs md:text-sm'>{description}</p>

        <Link
          href={link}
          className='uppercase hover:underline flex items-center font-bold text-xs'
        >
          SHOP NOW
          <FaCaretRight className='text-xs' />
        </Link>
      </div>
    </Card>
  )
}

export default SwiperProductCard
