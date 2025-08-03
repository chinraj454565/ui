"use client"

import { FC, useState } from "react"
import CustomSwiper from "@/modules/common/components/custom-swiper"
import Image from "next/image"
import { default as DSwiper } from "swiper"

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
  const [swiper, setSwiper] = useState<DSwiper | null>(null)
  return (
    <div className='container mt-4 lg:mt-0'>
      <h2 className='text-lg font-semibold mb-4'>Media from Real Customer</h2>

      <CustomSwiper
        swiperSlideProps={{ className: "my-6" }}
        swiperOptions={{
          controller: {
            control: swiper,
          },
          spaceBetween: 16,
          breakpoints: {
            320: { slidesPerView: 1.5 },
            640: { slidesPerView: 2 },
            768: { slidesPerView: 3 },
            1024: { slidesPerView: 4 },
          },
          onSwiper: (swiper) => {
            setSwiper(swiper as DSwiper)
          },
        }}
      >
        {imageUrls.map((src, index) => (
          <div
            key={index}
            className='relative aspect-[4/3] overflow-hidden rounded-md shadow-sm w-full'
          >
            <Image
              src={src}
              alt={`Review ${index + 1}`}
              className='object-cover rounded-md w-full h-full'
              width={300}
              height={150}
            />
            <span className='absolute bottom-1 left-[17%] text-[15px] font-medium text-white  px-1.5 py-0.5 rounded'>
              Before
            </span>
            <span className='absolute bottom-1 right-[17%] text-[15px] font-medium text-white  px-1.5 py-0.5 rounded'>
              After
            </span>
          </div>
        ))}
      </CustomSwiper>
    </div>
  )
}

export default RealCustomerMedia
