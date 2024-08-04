"use client"
import { Skeleton } from "@mantine/core"
import { useProducts } from "medusa-react"
import type { FC } from "react"
import { Navigation } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import ProductCard from "../components/product-card"

interface ChooseProductProps {}

const ChooseProduct: FC<ChooseProductProps> = () => {
  const { products, isLoading } = useProducts({
    expand: "variants.prices,images",
    limit: 10,
  })
  return (
    <div className='container'>
      <h2 className='ml-2 text-xl font-bold mt-5'>Chosen For You</h2>
      <Swiper
        key='kaaksdjf'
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
        {isLoading && (
          <>
            {Array.from(Array(10).keys()).map((_, i) => {
              return (
                <SwiperSlide key={i}>
                  <div>
                    <Skeleton height={200} />
                  </div>
                </SwiperSlide>
              )
            })}
          </>
        )}
        {products && (
          <>
            {products.map((product) => {
              console.log(products)
              return (
                <SwiperSlide
                  className='h-auto p-3 max-h-[365px]'
                  key={product.id}
                >
                  <ProductCard product={product} />
                </SwiperSlide>
              )
            })}
          </>
        )}
      </Swiper>
    </div>
  )
}

export default ChooseProduct
