"use client"
import { useProducts } from "@/modules/product/queries/use-products"
import { Anchor } from "@mantine/core"
import Link from "next/link"
import { useState, type FC } from "react"
import { default as DSwiper } from "swiper"
import { Controller, Navigation } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import ProductCard from "../components/product-card"

interface HotDealsProps {}

const HotDeals: FC<HotDealsProps> = () => {
  const { products, isLoading } = useProducts({
    limit: 10,
  })
  const [hotDealsSwiper, setHotDealsSwiper] = useState<DSwiper | null>(null)

  return (
    <div className='container'>
      <div className='justify-between flex items-center mt-5'>
        <h2 className='ml-2 text-xl font-bold '>Hot Deals</h2>
        <Anchor
          component={Link}
          href='/search?sortBy=top-rated'
          className='text-blue-500'
          size='xs'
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
        {products && (
          <>
            {products.map((product) => {
              return (
                <SwiperSlide
                  className='h-auto py-3 w-[180px] md:w-[199px] max-h-[365px]'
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

export default HotDeals
