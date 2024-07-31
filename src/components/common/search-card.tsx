import { Rating } from "@mantine/core"
import { MoneyAmount } from "@medusajs/medusa"
import { PricedProduct } from "@medusajs/medusa/dist/types/pricing"
import Image from "next/image"
import Link from "next/link"
import type { FC } from "react"
import IconHeart from "../icons/icon-heart"

interface SearchCardProps {
  product: PricedProduct
}

const SearchCard: FC<SearchCardProps> = ({ product }) => {
  return (
    <Link href={`/product/${product?.handle}`} className='group'>
      <div className='relative'>
        <Image
          className='w-full h-full'
          src={product?.thumbnail as string}
          alt={product?.title as string}
          width={100}
          height={100}
        />

        <button className='absolute top-2 right-2'>
          <IconHeart className='w-5 h-5' />
        </button>
      </div>
      <p className='font-semibold text-xs'>{product?.collection?.title}</p>
      <p className='text-sm group-hover:underline'>{product?.title}</p>
      <p className='text-sm'>11 colors</p>
      <div className='flex items-center'>
        <Rating readOnly size='xs' color='black' value={4.5} fractions={2} />
        <p className='text-xs'>11.3K</p>
      </div>
      <p className='font-bold'>
        {product?.variants.length > 1
          ? `Rs. ${(
              Math.min(
                ...product.variants.map(
                  (v) =>
                    v.prices.find((p: MoneyAmount) => p.currency_code === "inr")
                      ?.amount || 0
                )
              ) / 100
            ).toFixed(2)} - Rs. ${(
              Math.max(
                ...product.variants.map(
                  (v) =>
                    v.prices.find((p: MoneyAmount) => p.currency_code === "inr")
                      ?.amount || 0
                )
              ) / 100
            ).toFixed(2)}`
          : `Rs. ${(
              (product?.variants[0]?.prices.find(
                (price: MoneyAmount) => price.currency_code === "inr"
              )?.amount || 0) / 100
            ).toFixed(2)}`}
      </p>
    </Link>
  )
}

export default SearchCard
