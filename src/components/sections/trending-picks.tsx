"use client"
import { useProducts } from "medusa-react"
import type { FC } from "react"
import { Navigation } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import ProductCard from "../common/product-card"

interface TrendingPicksProps {}

const TrendingPicks: FC<TrendingPicksProps> = () => {
  const { products, isLoading } = useProducts({
    expand: "variants.prices,images",
    limit: 10,
  })
  console.log(products)
  return (
    <div className='container'>
      <h2 className='ml-2 text-xl font-bold mt-5'>Trending Picks</h2>
      <Swiper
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
        modules={[Navigation]}
        navigation
      >
        {products && (
          <>
            {products.map((product, index) => {
              console.log(product)
              return (
                <SwiperSlide key={product.id} className='h-auto p-3'>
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
