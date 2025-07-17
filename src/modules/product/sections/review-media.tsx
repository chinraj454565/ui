"use client"

import { FC } from "react"
import { Swiper, SwiperSlide } from "swiper/react"
import { Navigation } from "swiper/modules"
import "swiper/css"
import "swiper/css/navigation"
import OImage from "@/modules/common/components/o-image"
import Image from "next/image"

const imageUrls = [
  "/review/1.png",
  "/review/2.png",
  "/review/3.png",
  "/review/4.png",
  "/review/1.png",
  "/review/2.png",
  "/review/3.png",
  "/review/4.png",
]

const RealCustomerMedia: FC = () => {
  return (
    <div className='container mt-4 lg:mt-0'>
      <h2 className='text-lg font-semibold mb-4'>Media from Real Customer</h2>

      <Swiper
        slidesPerView='auto'
        spaceBetween={10}
        navigation
        modules={[Navigation]}
        className='!px-1'
      >
        {imageUrls.map((src, index) => (
          <SwiperSlide key={index} className='!w-[140px] md:!w-[260px] '>
            <div className='relative w-full aspect-[4/3] overflow-hidden rounded-md shadow-sm'>
              <Image
                src={src}
                alt={`Review ${index + 1}`}
                className='w-full h-full object-cover rounded-md'
                width={200}
                height={120}
              />
              <span className='absolute bottom-1 left-[17%] text-[15px] font-medium  text-white px-1.5 py-0.5 rounded'>
                Before
              </span>
              <span className='absolute bottom-1 right-[17%] text-[15px] font-medium  text-white px-1.5 py-0.5 rounded'>
                After
              </span>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  )
}

export default RealCustomerMedia
