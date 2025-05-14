"use client"

import React, { useState, type FC } from "react"
import ProductCard from "@/modules/landing/components/product-card"
import { default as DSwiper } from "swiper"
import { Controller, Navigation } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import { useSearchProducts } from "@/modules/search/queries/use-search"
import useSimilarProducts from "../queries/use-similarProduct"

interface SimilarProductsProps {
  productId: string
}

const SimilarProducts: FC<SimilarProductsProps> = ({ productId }) => {
  const [trendingPicksSwiper, setSimilarProductsSwiper] =
    useState<DSwiper | null>(null)

  const { data, isLoading } = useSimilarProducts(productId)

  console.log("data===============", data?.data?.data)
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
                  key={product.id}
                  className='h-auto max-h-[365px] py-3 w-[180px] md:w-[199px]'
                >
                  <ProductCard product={product} number={index + 1} />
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
