import Image from "next/image"
import Link from "next/link"
import { FC } from "react"

interface SwiperCategoryCardProps {
  image: string
  name: string
  url: string
}

const SwiperCategoryCard: FC<SwiperCategoryCardProps> = ({
  image,
  name,
  url,
}) => {
  return (
    <Link
      href='/categories'
      target='_blank'
      className='w-[240px] block bg-white shadow-faint rounded-lg'
    >
      <Image
        src={image}
        alt={`Shop ${name} category`}
        width={240}
        height={240}
        fetchPriority='high'
        className='w-full h-full object-cover rounded-t-lg'
        priority
      />
      <p className='text-sm font-medium text-center p-3'>{name}</p>
    </Link>
  )
}

export default SwiperCategoryCard
