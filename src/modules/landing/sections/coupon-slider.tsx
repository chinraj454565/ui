"use client"
import { useEffect, useState, type FC } from "react"

import { cn } from "@/libs/cn"
import Image from "next/image"
import { Autoplay, Pagination } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import { coupons } from "../data/coupons"

interface CouponSliderProps {}

const CouponSlider: FC<CouponSliderProps> = () => {
  const [isInitialized, setIsInitialized] = useState(false)

  // Filter only active sliders with images and URLs
  const activeSliders = coupons

  // Clone slides if fewer than 3 to prevent white gaps
  const adjustedSliders =
    activeSliders.length < 3
      ? [...activeSliders, ...activeSliders.slice(0, 3 - activeSliders.length)]
      : activeSliders

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsInitialized(true)
    }, 100)
    return () => clearTimeout(timer)
  }, [])

  if (adjustedSliders.length === 0) {
    return null
  }

  return (
    <div className='relative w-full my-[6px] container mx-auto pb-8'>
      <Swiper
        modules={[Pagination, Autoplay]}
        // navigation
        pagination={{
          clickable: true,
          bulletClass: "landing-pagination-bullet",
          bulletActiveClass: "landing-pagination-bullet-active",
        }}
        autoplay={{
          delay: 4000,
          disableOnInteraction: false,
        }}
        loop={adjustedSliders.length > 1}
        centeredSlides={true}
        speed={800}
        spaceBetween={10}
        slidesPerView={1}
        onInit={() => setTimeout(() => setIsInitialized(true), 50)}
        className={`landing-carousel ${!isInitialized ? "initializing" : ""}`}
      >
        {adjustedSliders.map((slider, index) => (
          <SwiperSlide
            key={`${slider.id}-${index}`}
            className={cn(
              "w-full",
              isInitialized ? "transition-all duration-300" : ""
            )}
          >
            <div className='bg-gradient-to-r my-10 from-[#30749D] h-[100px] relative rounded-lg to-[#304E87] p-3'>
              <div className='container max-w-6xl flex justify-between'>
                <Image
                  className='absolute -top-[70px]  w-[250px] h-[250px]'
                  src={slider.image}
                  unoptimized
                  alt={"Coupon"}
                  width={250}
                  height={250}
                />
                <div className='absolute left-1/2 text-white text-2xl [&_span]:text-4xl [&_span]:font-bold font-semibold top-1/2 -translate-x-1/2 -translate-y-1/2'>
                  {slider.label}
                </div>

                <div className='absolute right-10 top-1/2 -translate-y-1/2'>
                  {slider.guide}
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  )
}

export default CouponSlider
