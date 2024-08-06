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
        slidesPerView='auto'
        modules={[Navigation]}
        navigation
        spaceBetween={10}
      >
        {isLoading && (
          <>
            {Array.from(Array(10).keys()).map((_, i) => {
              return (
                <SwiperSlide key={i} className='w-[146px]'>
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
                  className='h-auto py-3 max-h-[365px] w-[180px] md:w-[199px]'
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
