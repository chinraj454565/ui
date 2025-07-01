"use client"
import SearchCard from "@/modules/search/components/search-card"
import { useSearchProducts } from "@/modules/search/queries/use-search"
import { Anchor, Skeleton } from "@mantine/core"
import Link from "next/link"
import { useState, type FC } from "react"
import { HiOutlineLightBulb } from "react-icons/hi"
import { default as DSwiper } from "swiper"
import { Controller, Navigation } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"

interface HotDealsProps {}

const HotDeals: FC<HotDealsProps> = () => {
  const { data: products, isLoading } = useSearchProducts({
    limit: "10",
    page: "1",
    sortBy: "best-selling",
  })
  const [hotDealsSwiper, setHotDealsSwiper] = useState<DSwiper | null>(null)

  return (
    <div className='container'>
      <div className='justify-between flex items-center mt-4'>
        <div className='flex items-center '>
          <HiOutlineLightBulb size={24} className='mr-2' />
          <h2 className='text-xl font-bold '>Hot Deals</h2>
        </div>
        <Anchor
          component={Link}
          href='/search?sortBy=best-selling'
          className='text-blue-500 font-bold'
          size='sm'
        >
          Show more
        </Anchor>
      </div>
      <Swiper
        slidesPerView='auto'
        spaceBetween={10}
        modules={[Navigation, Controller]}
        navigation
        onSwiper={(swiper) => setHotDealsSwiper(swiper)}
        controller={{ control: hotDealsSwiper }}
      >
        {isLoading && (
          <>
            {Array.from(Array(10).keys()).map((_, i) => {
              return (
                <SwiperSlide key={i} className='w-[180px] md:w-[199px]'>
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
  )
}

export default HotDeals
