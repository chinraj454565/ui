"use client"
import { cn } from "@/libs/cn"
import { type FC } from "react"

import { Navigation } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import SwiperProductCard from "../common/swiper-product-card"

interface ProductsCarouselProps {}

const ProductsCarousel: FC<ProductsCarouselProps> = () => {
  return (
    <div className='container !max-w-[2100px]'>
      <Swiper
        modules={[Navigation]}
        navigation={true}
        slidesPerView={1.5}
        spaceBetween={10}
        breakpoints={{
          640: {
            slidesPerView: 1.5,
          },
          768: {
            slidesPerView: 2.2,
          },
          1024: {
            slidesPerView: 2.5,
          },
          1280: {
            slidesPerView: 3.5,
          },
          1920: {
            slidesPerView: 3.5,
          },
          2560: {
            slidesPerView: 6,
          },
        }}
      >
        {Array.from({ length: 10 }).map((_, index) => (
          <SwiperSlide key={index}>
            <SwiperProductCard
              color={cn({
                "bg-yellow-300": index === 0 || index === 4,
                "bg-purple-300": index === 1 || index === 5,
                "bg-pink-300": index === 2 || index === 6,
                "bg-green-300": index === 3,
              })}
              image='/product.png'
              title='New Farmacy Honey Vanilla Cream'
              description='The Fan Fave formula in a limited edition scent'
              price='6'
              link='/product'
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  )
}

export default ProductsCarousel
