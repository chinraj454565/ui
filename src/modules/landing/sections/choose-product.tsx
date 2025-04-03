"use client"
import { Skeleton } from "@mantine/core"
import type { FC } from "react"
import { Navigation } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import { useProducts } from "../../product/queries/use-products"
import ProductCard from "../components/product-card"

interface ChooseProductProps {}

const ChooseProduct: FC<ChooseProductProps> = () => {
  const { products, isLoading } = useProducts({
    limit: 10,
    page: 1,
  })

  return (
    <div className='bg-[#FBF3EA] py-10'>
      <div className='container'>
        <h2 className='ml-2 text-2xl font-bold text-center'>Chosen For You</h2>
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
    </div>
  )
}

export default ChooseProduct
