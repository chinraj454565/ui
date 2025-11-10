import OImage from "@/modules/common/components/o-image"
import Link from "next/link"
import { FC } from "react"

interface SwiperBrandCardProps {
  image: string
  name: string
  url: string
  description: string
}

const SwiperBrandCard: FC<SwiperBrandCardProps> = ({
  image,
  name,
  url,
  description,
}) => {
  return (
    <Link
      href={url}
      target='_blank'
      className='w-full block bg-white shadow-xl rounded-lg overflow-hidden mr-4'
    >
      <div className='relative'>
        <OImage
          src={image}
          alt={name}
          width={240}
          height={240}
          className='w-[360px] h-[260px] object-cover block !rounded-t-xl !rounded-b-none'
        />
        <div className='bg-[#FCE1D3] p-4 w-full h-[140px] overflow-hidden'>
          <p className='text-md font-semibold leading-tight mb-1 line-clamp-1'>
            {name}
          </p>
          <p className='text-xs font-medium text-gray-700 leading-snug line-clamp-3'>
            {description}
          </p>
        </div>
      </div>
    </Link>
  )
}

export default SwiperBrandCard
