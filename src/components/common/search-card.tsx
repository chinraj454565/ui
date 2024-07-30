import { Rating } from "@mantine/core"
import Image from "next/image"
import Link from "next/link"
import type { FC } from "react"
import IconHeart from "../icons/icon-heart"

interface SearchCardProps {
  image: string
  title: string
  price: string
  rating: number
  ratingValue: string
  label?: string
  reviews: number
  colors?: number
}

const SearchCard: FC<SearchCardProps> = ({
  image,
  title,
  price,
  rating,
  ratingValue,
  label,
  reviews,
  colors,
}) => {
  return (
    <Link href={`/product/${title}`} className='group'>
      <div className='relative'>
        <Image
          className='w-full h-full'
          src={image}
          alt={title}
          width={100}
          height={100}
        />

        <button className='absolute top-2 right-2'>
          <IconHeart className='w-5 h-5' />
        </button>
      </div>
      <p className='font-semibold text-xs'>{label}</p>
      <p className='text-sm group-hover:underline'>{title}</p>
      <p className='text-sm'>{colors} colors</p>
      <div className='flex items-center'>
        <Rating size='xs' color='black' value={rating} fractions={2} />
        <p className='text-xs'>{ratingValue}</p>
      </div>
      <p className='font-bold'>{price}</p>
    </Link>
  )
}

export default SearchCard
