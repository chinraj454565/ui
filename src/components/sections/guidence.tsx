"use client"
import type { FC } from "react"

import { Anchor } from "@mantine/core"
import { Navigation } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import SmallCard from "../common/small-card"

interface GuidenceProps {}

const Guidence: FC<GuidenceProps> = () => {
  return (
    <div className='container flex flex-col lg:flex-row justify-between'>
      <div>
        <p className='text-xl font-bold'>Need a Little Guidance?</p>
        <p className='text-sm'>
          Check out our{" "}
          <Anchor href='/' underline='always'>
            Buying Guides
          </Anchor>
        </p>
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

export default Guidence
