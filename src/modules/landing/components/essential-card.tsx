import { cn } from "@/libs/cn"
import { Card } from "@mantine/core"
import Link from "next/link"
import type { FC } from "react"
import { FaCaretRight } from "react-icons/fa"

interface SwiperEssentialCardProps {
  image: string
  title: string
  subtitle: string
  link: string
  textColor?: string
  shopText?: string
}

const SwiperEssentialCard: FC<SwiperEssentialCardProps> = ({
  image,
  title,
  subtitle,
  link,
  textColor,
  shopText,
}) => {
  return (
    <Card
      component={Link}
      href={link}
      className={cn("w-full h-full p-0 relative overflow-hidden")}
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
          target={link.includes("https://") ? "_blank" : "_self"}
          className='hover:underline flex items-center font-bold text-xs'
        >
          {shopText || "Shop Now"}
          <FaCaretRight className='text-xs ml-1' />
        </Link>
      </div>
    </Card>
  )
}

export default SwiperEssentialCard
