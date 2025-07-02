import { cn } from "@/libs/cn"
import { Card } from "@mantine/core"
import { default as Image } from "next/image"
import Link from "next/link"
import type { FC } from "react"
import { FaCaretRight } from "react-icons/fa"

interface BrandCardProps {
  image: string
  title: string
  description?: string
  link: string
  cta?: string
  className?: string
}

const BrandCard: FC<BrandCardProps> = ({
  image,
  title,
  description,
  link,
  cta = "Shop Now",
  className,
}) => {
  return (
    <Card
      component={Link}
      href={link}
      className={cn(
        className,
        "rounded-lg h-full w-full group overflow-hidden"
      )}
    >
      <Card.Section>
        <Image src={image} alt={title} width={1280} height={768} />
      </Card.Section>
      <div className='pt-4 px-3'>
        <h2 className='text-lg lg:text-xl  font-bold'>{title}</h2>
        <p className='text-xs lg:text-sm  group-hover:underline'>
          {description}
        </p>
        <Link
          href={link}
          className='uppercase mt-2 group-hover:underline flex items-center font-bold text-xs'
        >
          {cta}
          <FaCaretRight className='text-xs' />
        </Link>
      </div>
    </Card>
  )
}

export default BrandCard
