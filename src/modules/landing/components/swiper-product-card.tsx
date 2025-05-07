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
        "w-full p-0 h-full mx-1",
        "transition-opacity duration-300",
        isActive !== undefined
          ? isActive
            ? "opacity-100 scale-100 md:scale-[1.02] md:rounded-2xl"
            : "opacity-50 scale-100 md:rounded-md"
          : "opacity-70 scale-100 md:rounded-md" // Default state when isActive is undefined (during initialization)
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
          width={600}
          height={400}
        />
      </Card.Section>

      <div className='md:p-4 p-2 flex flex-col gap-1 md:gap-2'>
        <p className='text-sm md:text-base font-bold'>{title}</p>
        <p className='text-xs md:text-sm'>{description}</p>

        <Link
          href={link}
          className=' hover:underline flex items-center font-bold text-xs'
        >
          {label}
          <FaCaretRight className='text-xs' />
        </Link>
      </div>
    </Card>
  )
}

export default SwiperProductCard
