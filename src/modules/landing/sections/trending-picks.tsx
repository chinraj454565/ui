"use client"
import { useProducts } from "medusa-react"
import { useState, type FC } from "react"
import { default as DSwiper } from "swiper"
import { Controller, Navigation } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import ProductCard from "../components/product-card"

interface TrendingPicksProps {
  title?: string
}

const TrendingPicks: FC<TrendingPicksProps> = ({
  title = "Trending Picks",
}) => {
  const { products, isLoading } = useProducts({
    expand: "variants.prices,images",
    limit: 10,
  })
  const [trendingPicksSwiper, setTrendingPicksSwiper] =
    useState<DSwiper | null>(null)

  return (
    <div className='container'>
      <h2 className='ml-2 text-xl font-bold mt-5'>{title}</h2>
      <Swiper
        id='trending-picks'
        className='trending-picks'
        // breakpoints={{
        //   480: {
        //     slidesPerView: 2,
        //   },
        //   680: {
        //     slidesPerView: 3.5,
        //   },
        //   1024: {
        //     slidesPerView: 6,
        //   },
        // }}
        slidesPerView='auto'
        spaceBetween={10}
        modules={[Navigation, Controller]}
        navigation
        onInit={(swiper) => setTrendingPicksSwiper(swiper)}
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

export default TrendingPicks
