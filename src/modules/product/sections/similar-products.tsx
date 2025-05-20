"use client"

import SearchCard from "@/modules/search/components/search-card"
import { useState, type FC } from "react"
import { default as DSwiper } from "swiper"
import { Controller, Navigation } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import useSimilarProducts from "../queries/use-similarProduct"

interface SimilarProductsProps {
  productId: string
}

const SimilarProducts: FC<SimilarProductsProps> = ({ productId }) => {
  const [trendingPicksSwiper, setSimilarProductsSwiper] =
    useState<DSwiper | null>(null)

  const { data, isLoading } = useSimilarProducts(productId)

  const products = data?.data?.data
  return (
    <div className='container'>
      <h2 className=' text-xl font-bold mt-5'>Similar Products</h2>
      <Swiper
        id='trending-picks'
        className='trending-picks'
        slidesPerView='auto'
        spaceBetween={10}
        modules={[Navigation, Controller]}
        navigation
        onInit={(swiper) => setSimilarProductsSwiper(swiper)}
        controller={{ control: trendingPicksSwiper, by: "container" }}
      >
        {products && (
          <>
            {products.map((product, index) => {
              return (
                <SwiperSlide
                  className='h-auto py-3 max-h-[500px] lg:max-h-[450px] w-[180px] md:w-[199px] '
                  key={product.id}
                >
                  <SearchCard product={product} />
                </SwiperSlide>
              )
            })}
          </>
        )}
      </Swiper>
    </div>
  )
}

export default SimilarProducts
