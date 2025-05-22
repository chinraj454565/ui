"use client"
import SearchCard from "@/modules/search/components/search-card"
import { useSearchProducts } from "@/modules/search/queries/use-search"
import { Skeleton } from "@mantine/core"
import type { FC } from "react"
import { Navigation } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"

interface ChooseProductProps {}

const ChooseProduct: FC<ChooseProductProps> = () => {
  const { data: products, isLoading } = useSearchProducts({
    limit: "10",
    page: "1",
    sortBy: "best-selling",
  })

  return (
    <div className='bg-[#FBF3EA] py-10'>
      <div className='container'>
        <h2 className='ml-2 text-2xl font-bold text-center mb-10 mt-4'>
          Chosen For You
        </h2>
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
              {products?.pages[0].data?.data?.products.map((product) => {
                return (
                  <SwiperSlide
                    className='h-auto py-3 max-h-[500px] lg:max-h-[450px] w-[180px] md:w-[199px]'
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
    </div>
  )
}

export default ChooseProduct
