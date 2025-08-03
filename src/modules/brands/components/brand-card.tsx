import OImage from "@/modules/common/components/o-image"
import Image from "next/image"
import Link from "next/link"
import { FC } from "react"

interface BrandCardProps {
  image: string
  title: string
  handle: string
}

const BrandCard: FC<BrandCardProps> = ({ image, title, handle }) => {
  return (
    <Link
      href={handle}
      target='_blank'
      className='w-[240px] block bg-white shadow-faint rounded-lg'
    >
      <OImage
        src={image}
        alt={title}
        width={240}
        height={240}
        className='w-full h-full object-cover rounded-t-lg'
      />
      <p className='text-sm font-medium text-center p-3'>{title}</p>
    </Link>
  )
}

export default BrandCard
