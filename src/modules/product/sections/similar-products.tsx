"use client"
import ProductCard from "@/modules/landing/components/product-card"
import { useProducts } from "medusa-react"
import { useState, type FC } from "react"
import { default as DSwiper } from "swiper"
import { Controller, Navigation } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"

interface SimilarProductsProps {}

const SimilarProducts: FC<SimilarProductsProps> = () => {
  const { products, isLoading } = useProducts({
    expand: "variants.prices,images",
    limit: 10,
  })
  const [trendingPicksSwiper, setSimilarProductsSwiper] =
    useState<DSwiper | null>(null)

  return (
    <div className='container'>
      <h2 className='ml-2 text-xl font-bold mt-5'>Similar Products</h2>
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
              console.log(product)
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
