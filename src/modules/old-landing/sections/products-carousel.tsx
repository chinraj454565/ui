"use client"
import { useEffect, useState, type FC } from "react"

import { cn } from "@/libs/cn"
import { ILandingSlider } from "@/modules/types/landing-slider"
import { Navigation } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import SwiperProductCard from "../components/swiper-product-card"

interface ProductsCarouselProps {
  sliders: ILandingSlider[]
}

const ProductsCarousel: FC<ProductsCarouselProps> = ({ sliders }) => {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isInitialized, setIsInitialized] = useState(false)

  // Clone slides if fewer than 4 to prevent white gaps
  const adjustedSliders =
    sliders.length < 4
      ? [...sliders, ...sliders.slice(0, 4 - sliders.length)]
      : sliders

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsInitialized(true)
    }, 100)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className='relative w-full my-[6px]'>
      <Swiper
        modules={[Navigation]}
        navigation
        loop
        centeredSlides={adjustedSliders.length >= 4}
        speed={800}
        spaceBetween={0}
        slidesPerView={1.4}
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        onInit={() => setTimeout(() => setIsInitialized(true), 50)}
        className={`products-carousel ${!isInitialized ? "initializing" : ""}`}
        breakpoints={{
          0: { slidesPerView: 1.2 },
          640: { slidesPerView: 1.3 },
          768: { slidesPerView: 1.6 },
          1024: { slidesPerView: 1.6 },
          1280: { slidesPerView: 1.6 },
        }}
      >
        {adjustedSliders.map((slider, index) => (
          <SwiperSlide
            key={index}
            className={cn(
              "w-full px-[3px]",
              isInitialized ? "transition-all duration-300" : ""
            )}
          >
            <SwiperProductCard
              bgColor={slider.bgColor}
              textColor={slider.textColor}
              image={slider.image || ""}
              title={slider.title || ""}
              description={slider.description || ""}
              link={slider.url || ""}
              price={"6"}
              label={slider.label || ""}
              isActive={index === activeIndex}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  )
}

export default ProductsCarousel
