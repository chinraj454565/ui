import { cn } from "@/libs/cn"
import { Card } from "@mantine/core"
import Image from "next/image"
import Link from "next/link"
import type { FC } from "react"
import { FaCaretRight } from "react-icons/fa"
import { SwiperSlide } from "swiper/react"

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
    <SwiperSlide>
      <Card className={cn("w-full p-0", color)}>
        <Card.Section className='w-full m-0 p-0'>
          <Image
            unoptimized
            src={image}
            className='w-full aspect-[16/10] h-full'
            alt={title}
            width={150}
            height={100}
          />
        </Card.Section>

        <div className='p-4 flex flex-col gap-2'>
          <p className=' font-bold'>{title}</p>
          <p className='text-xs '>{description}</p>

          <Link
            href={link}
            className='uppercase hover:underline flex items-center font-bold text-xs'
          >
            SHOP NOW
            <FaCaretRight className='text-xs' />
          </Link>
        </div>
      </Card>
    </SwiperSlide>
  )
}

export default SwiperProductCard
