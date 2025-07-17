"use client"

import { useState, type FC } from "react"
import { default as DSwiper } from "swiper"
import { Controller, Navigation } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import useSimilarProducts from "../queries/use-similarProduct"
import HorizontalSearchCard from "@/modules/search/components/vertical-search-card"

interface SimilarProductsProps {
  productId: string
}

const buttonBgColors = ["#FDF4DD", "#FFF2F2", "#FBEBE0", "#FFD4DA"]

const SimilarProducts: FC<SimilarProductsProps> = ({ productId }) => {
  const [trendingPicksSwiper, setSimilarProductsSwiper] =
    useState<DSwiper | null>(null)

  const { data, isLoading } = useSimilarProducts(productId)
  const products = data?.data?.data || []

  return (
    <div className='container'>
      <h2 className='text-xl font-bold mt-5 mb-3'>
        Frequently Bought Together
      </h2>
      <Swiper
        id='trending-picks'
        className='trending-picks !px-1'
        slidesPerView='auto'
        spaceBetween={10}
        modules={[Navigation, Controller]}
        navigation
        onInit={(swiper) => setSimilarProductsSwiper(swiper)}
        controller={{ control: trendingPicksSwiper, by: "container" }}
      >
        {isLoading
          ? Array.from({ length: 4 }).map((_, index) => (
              <SwiperSlide
                key={`shimmer-${index}`}
                className='h-auto w-[300px] min-w-[300px] max-w-[300px] py-2'
              >
                <div className='border rounded-lg w-full max-w-[340px] bg-white animate-pulse'>
                  <div className='flex p-3'>
                    <div className='w-28 h-28 bg-gray-200 rounded-md' />
                    <div className='flex flex-col justify-between ml-3 flex-grow'>
                      <div className='space-y-2'>
                        <div className='h-4 bg-gray-200 rounded w-3/4' />
                        <div className='h-3 bg-gray-200 rounded w-1/2' />
                        <div className='flex gap-2'>
                          <div className='h-4 w-12 bg-gray-200 rounded' />
                          <div className='h-4 w-12 bg-gray-200 rounded' />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className='h-9 bg-gray-200 rounded-b' />
                </div>
              </SwiperSlide>
            ))
          : products.map((product: any, index: number) => {
              const bgColor = buttonBgColors[index % buttonBgColors.length]
              return (
                <SwiperSlide
                  key={product.id}
                  className='h-auto w-[300px] min-w-[300px] max-w-[300px] sm:w-[260px] sm:min-w-[260px] sm:max-w-[260px]  py-2'
                >
                  <HorizontalSearchCard product={product} bgColor={bgColor} />
                </SwiperSlide>
              )
            })}
      </Swiper>
    </div>
  )
}

export default SimilarProducts
