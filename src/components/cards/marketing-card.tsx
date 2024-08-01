import { cn } from "@/libs/cn"
import { default as Image } from "next/image"
import Link from "next/link"
import type { FC } from "react"
import { FaCaretRight } from "react-icons/fa"

interface MarketingCardProps {
  image: string
  title: string
  description?: string
  link: string
  cta?: string
  className?: string
}

const MarketingCard: FC<MarketingCardProps> = ({
  image,
  title,
  description,
  link,
  cta = "Shop Now",
  className,
}) => {
  return (
    <div className={cn(className, "rounded-lg group overflow-hidden")}>
      <Image src={image} alt={title} width={1280} height={768} />
      <div className='p-7'>
        <h2 className='text-xl  font-bold'>{title}</h2>
        <p className='text-sm  group-hover:underline'>{description}</p>
        <Link
          href={link}
          className='uppercase mt-2 group-hover:underline flex items-center font-bold text-xs'
        >
          {cta}
          <FaCaretRight className='text-xs' />
        </Link>
      </div>
    </div>
  )
}

export default MarketingCard
