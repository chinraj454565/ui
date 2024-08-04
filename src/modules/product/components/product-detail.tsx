"use client"
import { cn } from "@/libs/cn"
import { Button, ColorSwatch, Divider, Rating } from "@mantine/core"
import { PricedVariant } from "@medusajs/medusa/dist/types/pricing"
import { useState, type FC } from "react"
import { FaCheck } from "react-icons/fa6"
import { IoHeart } from "react-icons/io5"
import { useProduct } from "../provider/product-provider"
import Amount from "./amount"

interface ProductDetailProps {}

const ProductDetail: FC<ProductDetailProps> = () => {
  const { product } = useProduct()
  const [selectedVariant, setSelectedVariant] = useState<PricedVariant>(
    product?.variants[0] as PricedVariant
  )
  return (
    <div className='flex gap-2 flex-col h-full justify-between'>
      <div className='flex flex-col gap-2'>
        <h1 className='text-2xl font-bold'>{product?.title}</h1>
        <div className='flex items-center gap-2'>
          <Rating value={4.9} fractions={2} readOnly />
          <p className='text-sm text-gray-500'>4.9/5.0</p>
          <p className='text-sm text-gray-500'>(169 ratings)</p>
        </div>
        <p className='text-sm text-gray-500 font-medium'>
          Highly rated by customers for:{" "}
          <strong className='text-primary'>smell, satisfaction, frizz</strong>
        </p>
        <div className='flex gap-2'>
          <p className='text-sm text-gray-500 font-medium'>
            <button className='underline'>Ask Questions</button>
            (343 Questions)
          </p>
          <Divider orientation='vertical' />
          <div className='flex items-center'>
            <IoHeart className='w-5 h-5' />
            <span className='text-sm text-gray-500 font-medium'>53K</span>
          </div>
        </div>
      </div>
      <div className='flex max-w-md flex-col gap-2'>
        <Amount variant={selectedVariant} />
      </div>

      <div>
        <p className='text-sm text-gray-500 font-medium'>Shades</p>
        <div className='flex gap-2 mt-2'>
          {product?.variants.map((variant) => (
            <div key={variant.id} className='relative'>
              <ColorSwatch
                onClick={() => setSelectedVariant(variant)}
                color={variant.title as string}
                className={cn("cursor-pointer", {
                  "ring-4 ring-primary/50": selectedVariant.id === variant.id,
                })}
              />
              <div
                className={cn(
                  "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2  opacity-0",
                  {
                    "opacity-100": selectedVariant.id === variant.id,
                  }
                )}
              >
                <FaCheck className='w-4 h-4 text-gray-200' />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className='flex gap-2 flex-col'>
        <Button
          radius={0}
          size='lg'
          className='w-full uppercase tracking-wide font-normal text-sm'
          color='primary'
        >
          Checkout Now
        </Button>
        <Button
          variant='outline'
          radius={0}
          size='lg'
          className='w-full  uppercase tracking-wide font-normal text-sm'
          color='primary'
        >
          Add to Cart
        </Button>
      </div>
    </div>
  )
}

export default ProductDetail
