"use client"
import type { FC } from "react"

import { Navigation } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import SmallCard from "../common/small-card"

interface CategoriesProps {}

const Categories: FC<CategoriesProps> = () => {
  return (
    <div className='container flex flex-col lg:flex-row justify-between'>
      <div>
        <p className='text-xl font-bold'>Featured Categories</p>
        <p className='text-sm'>Shop what&apos;s popular now.</p>
      </div>
      <div className='max-w-4xl w-full'>
        <Swiper
          slidesPerView={3}
          breakpoints={{
            480: {
              slidesPerView: 4.5,
            },
            680: {
              slidesPerView: 6.1,
            },
            1024: {
              slidesPerView: 8,
            },
          }}
          modules={[Navigation]}
          navigation
        >
          <SwiperSlide>
            <SmallCard image={"/product2.webp"} title='Blush' />
          </SwiperSlide>
          <SwiperSlide>
            <SmallCard image={"/product2.webp"} title='Blush' />
          </SwiperSlide>
          <SwiperSlide>
            <SmallCard image={"/product2.webp"} title='Blush' />
          </SwiperSlide>
          <SwiperSlide>
            <SmallCard image={"/product2.webp"} title='Blush' />
          </SwiperSlide>
          <SwiperSlide>
            <SmallCard image={"/product2.webp"} title='Blush' />
          </SwiperSlide>
          <SwiperSlide>
            <SmallCard image={"/product2.webp"} title='Blush' />
          </SwiperSlide>
          <SwiperSlide>
            <SmallCard image={"/product2.webp"} title='Blush' />
          </SwiperSlide>
          <SwiperSlide>
            <SmallCard image={"/product2.webp"} title='Blush' />
          </SwiperSlide>
        </Swiper>
      </div>
    </div>
  )
}

export default Categories
