import OImage from "@/modules/common/components/o-image"
import { IProduct } from "@/modules/types/product"
import { ActionIcon, Rating } from "@mantine/core"
import Link from "next/link"
import type { FC } from "react"
import IconHeart from "../../../components/icons/icon-heart"

interface SearchCardProps {
  product: IProduct
}

const SearchCard: FC<SearchCardProps> = ({ product }) => {
  return (
    <Link href={`/product/${product?.handle}`} className='group'>
      <div className='relative'>
        <OImage
          className='w-full h-full'
          src={product?.productThumbnail?.url ?? ""}
          alt={product?.title as string}
          width={100}
          height={100}
        />

        <ActionIcon
          variant='subtle'
          radius='xl'
          className='absolute top-2 right-2'
        >
          <IconHeart className='w-5 h-5' />
        </ActionIcon>
      </div>
      {/* <p className='font-semibold text-xs'>{product?.productCategory?.title}</p> */}
      <p className='text-sm group-hover:underline'>{product?.title}</p>
      <p className='text-sm'>11 colors</p>
      <div className='flex items-center'>
        <Rating readOnly size='xs' color='pink' value={4.5} fractions={2} />
      </div>
      <p className='font-bold'>
        {product?.variants.length > 1
          ? `Rs. ${Math.floor(
              Math.min(...product?.variants?.map((v) => v?.currentPrice || 0))
            )} - Rs. ${Math.floor(
              Math.max(...product?.variants?.map((v) => v?.currentPrice || 0))
            )}`
          : `Rs. ${Math.floor(product?.variants[0]?.currentPrice || 0)}`}
      </p>
    </Link>
  )
}

export default SearchCard
