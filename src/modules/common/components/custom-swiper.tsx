"use client"

import { cn } from "@/libs/cn"
import React, { FC, useId } from "react"
import { LuChevronLeft, LuChevronRight } from "react-icons/lu"
import { Controller, Navigation } from "swiper/modules"
import {
  Swiper,
  SwiperProps,
  SwiperRef,
  SwiperSlide,
  SwiperSlideProps,
} from "swiper/react"

interface CustomSwiperProps {
  children: React.ReactNode | React.ReactNode[]
  swiperSlideProps?: SwiperSlideProps & { control?: SwiperRef }
  swiperOptions?: SwiperProps
  id?: string
  className?: string
}

const CustomSwiper: FC<CustomSwiperProps> = ({
  children,
  swiperSlideProps,
  swiperOptions,
  id,
  className,
}) => {
  const uniqueId = useId()
  const swiperId = id || uniqueId
  const nextElClass = `custom-swiper-next-${swiperId.replace(/:/g, "-")}`
  const prevElClass = `custom-swiper-prev-${swiperId.replace(/:/g, "-")}`

  return (
    <div className={cn("custom-swiper-wrapper relative", className)}>
      <Swiper
        modules={[Navigation, Controller]}
        id={swiperId}
        className='custom-swiper'
        navigation={{
          nextEl: `.custom-swiper-next.${nextElClass}`,
          prevEl: `.custom-swiper-prev.${prevElClass}`,
        }}
        slidesPerView={"auto"}
        spaceBetween={12}
        {...swiperOptions}
      >
        {React.Children.map(children, (child, index) => (
          <SwiperSlide key={index} {...swiperSlideProps}>
            {child}
          </SwiperSlide>
        ))}
      </Swiper>
      <div className={`${nextElClass} custom-swiper-next z-10`}>
        <LuChevronRight className='text-xl font-bold' strokeWidth={3} />
      </div>
      <div className={`${prevElClass} custom-swiper-prev z-10`}>
        <LuChevronLeft className='text-xl font-bold' strokeWidth={3} />
      </div>
    </div>
  )
}

export default CustomSwiper
