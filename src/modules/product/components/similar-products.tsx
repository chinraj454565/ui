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
        breakpoints={{
          480: {
            slidesPerView: 2,
          },
          680: {
            slidesPerView: 3.5,
          },
          1024: {
            slidesPerView: 6,
          },
        }}
        slidesPerView={2}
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
                  className='h-auto max-h-[365px] p-3'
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
