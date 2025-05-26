import { cn } from "@/libs/cn"
import OImage from "@/modules/common/components/o-image"
import { Card } from "@mantine/core"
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
  bgColor?: string
  textColor?: string
  label?: string
  isActive?: boolean
}

const SwiperProductCard: FC<SwiperProductCardProps> = ({
  image,
  title,
  description,
  price,
  link,
  isClean = false,
  bgColor,
  textColor,
  label,
  isActive,
}) => {
  return (
    <Card
      component={Link}
      href={link}
      className={cn(
        "w-full p-0 h-full ",
        "transition-opacity duration-300",
        isActive !== undefined
          ? isActive
            ? "opacity-100 scale-100  md:rounded-md"
            : "opacity-50 scale-100 md:rounded-md"
          : "opacity-70 scale-100 md:rounded-md"
      )}
      styles={{
        root: {
          backgroundColor: bgColor,
          color: textColor,
          border: "none",
          boxShadow: "none",
        },
      }}
    >
      <Card.Section className='w-full m-0 p-0'>
        <OImage
          src={image}
          className='w-full aspect-[23/9] object-cover rounded-none'
          alt={title}
          width={1500}
          height={1000}
        />
      </Card.Section>

      <div className='md:p-4 p-2 flex flex-col gap-1 md:gap-2'>
        <p className='text-xs md:text-base font-bold'>{title}</p>
        <p className='text-[10px] md:text-sm h-[3lh] lg:h-[2lh]'>
          {description}
        </p>

        <Link
          href={link}
          className=' hover:underline flex items-center uppercase font-bold text-xs md:text-base'
        >
          {label || "Shop Now"}
          <FaCaretRight className='text-xs' />
        </Link>
      </div>
    </Card>
  )
}

export default SwiperProductCard
