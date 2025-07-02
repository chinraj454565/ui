import { cn } from "@/libs/cn"
import { Card } from "@mantine/core"
import Link from "next/link"
import type { FC } from "react"
import { FaCaretRight } from "react-icons/fa"

interface SwiperOfferCardProps {
  image: string
  title: string
  subtitle: string

  link: string

  textColor?: string
}

const SwiperOfferCard: FC<SwiperOfferCardProps> = ({
  image,
  title,
  subtitle,
  link,
  textColor,
}) => {
  return (
    <Card
      component={Link}
      href={link}
      className={cn("w-full h-[300px] p-0 relative overflow-hidden")}
      styles={{
        root: {
          backgroundImage: `url(${image})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          color: textColor,
        },
      }}
    >
      <div className='absolute inset-x-0 bottom-0 bg-gradient-to-t from-black to-transparent h-[160px]' />
      <div className='absolute bottom-0 left-0 md:p-4 p-2 flex flex-col gap-1 md:gap-2'>
        <p className='text-base md:text-xl font-bold'>{title}</p>
        <p className='text-xs md:text-sm'>{subtitle}</p>

        <Link
          href={link}
          className='hover:underline flex items-center font-bold text-xs'
        >
          Shop Now
          <FaCaretRight className='text-xs ml-1' />
        </Link>
      </div>
    </Card>
  )
}

export default SwiperOfferCard
