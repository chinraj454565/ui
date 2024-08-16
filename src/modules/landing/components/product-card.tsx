import { Button, Text } from "@mantine/core"
import { MoneyAmount } from "@medusajs/medusa"
import { PricedProduct } from "@medusajs/medusa/dist/types/pricing"
import { default as Image } from "next/image"
import Link from "next/link"
import type { FC } from "react"

interface ProductCardProps {
  product: PricedProduct
  number?: number
  label?: string
}

const ProductCard: FC<ProductCardProps> = ({ product, number, label }) => {
  return (
    <Link
      href={`/product/${product.handle}/`}
      className='p-2 h-full flex flex-col overflow-hidden relative shadow-lg border transition-transform hover:-translate-y-1 hover:shadow-xl  rounded-md'
    >
      <div className='h-[222px] w-full relative group'>
        <Image
          src={(product?.thumbnail as string) || "/no-image.jpg"}
          alt={product?.title as string}
          width={150}
          className='w-full  object-cover h-full'
          height={300}
        />
        <Button
          variant='filled'
          color='primary'
          size='compact-xs'
          className='absolute bottom-0 left-0 right-0 w-full  opacity-0 group-hover:opacity-100 transition-opacity duration-300'
        >
          Quick Look
        </Button>
      </div>
      {product?.created_at &&
        new Date(product.created_at).getTime() >
          new Date().getTime() - 7 * 24 * 60 * 60 * 1000 && (
          <div className='absolute top-2 bg-primary uppercase text-white text-[10px] px-2 rounded'>
            New
          </div>
        )}
      {number && (
        <div
          className='absolute top-0 right-0 w-0 h-0
                        border-t-[60px] border-l-[60px]
                        border-t-primary border-l-transparent'
        >
          <span
            className='absolute top-[-51px] right-[5px]
                           text-white  font-bold'
          >
            #{number}
          </span>
        </div>
      )}
      <div className='flex flex-col gap-1'>
        <Text lineClamp={3} className='text-sm font-bold'>
          {product?.title}
        </Text>
        <p className='text-sm text-gray-500'>{product?.subtitle}</p>
      </div>
      <p className='text-sm font-bold justify-self-end mt-auto'>
        {product?.variants.length > 1
          ? `Rs. ${Math.floor(
              Math.min(
                ...product.variants.map(
                  (v) =>
                    v.prices.find((p: MoneyAmount) => p.currency_code === "inr")
                      ?.amount || 0
                )
              ) / 100
            )} - Rs. ${Math.floor(
              Math.max(
                ...product.variants.map(
                  (v) =>
                    v.prices.find((p: MoneyAmount) => p.currency_code === "inr")
                      ?.amount || 0
                )
              ) / 100
            )}`
          : `Rs. ${Math.floor(
              (product?.variants[0]?.prices.find(
                (price: MoneyAmount) => price.currency_code === "inr"
              )?.amount || 0) / 100
            )}`}
      </p>
    </Link>
  )
}

export default ProductCard
