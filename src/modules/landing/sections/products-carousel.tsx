"use client"
import { useEffect, useState, type FC } from "react"

import { cn } from "@/libs/cn"
import { ILandingSlider } from "@/modules/types/landing-slider"
import { Navigation } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import SwiperProductCard from "../components/swiper-product-card"

const banners = [
  {
    color: "bg-primary text-white",
    image: "/banner-2.png",
    title: "Gentle Black Cleansing Puff",
    description: "Double cleanse like a pro",
    link: "/product",
    price: "6",
  },
  {
    color: "bg-stone-500 text-white",
    image: "/banner-3.png",
    title: "I’m from Ginseng Mask 120g",
    description:
      "I’m from Ginseng Mask 120g | FREE CO2 CARBOXY THERAPY FACIAL BRUSH",
    link: "/product",
    price: "6",
  },
  {
    color: "bg-green-500 text-white",
    image: "/banner-4.png",
    title: "New Farmacy Honey Vanilla Cream",
    description: "The Fan Fave formula in a limited edition scent",
    link: "/product",
    price: "6",
  },
  {
    color: "bg-primary text-white",
    image: "/banner-2.png",
    title: "Gentle Black Cleansing Puff",
    description: "Double cleanse like a pro",

    link: "/product",
    price: "6",
  },
]

interface ProductsCarouselProps {
  sliders: ILandingSlider[]
}

const ProductsCarousel: FC<ProductsCarouselProps> = ({ sliders }) => {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isInitialized, setIsInitialized] = useState(false)

  // Use effect to ensure initialization state is properly set
  useEffect(() => {
    // Set a small delay to ensure CSS is applied before initialization
    const timer = setTimeout(() => {
      setIsInitialized(true)
    }, 100)

    return () => clearTimeout(timer)
  }, [])

  return (
    <div className='relative w-full mt-2'>
      <Swiper
        modules={[Navigation]}
        navigation
        loop
        centeredSlides={true}
        speed={800}
        spaceBetween={20}
        slidesPerView={1.4}
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        onInit={() => {
          // Set a small delay to ensure the swiper is fully initialized
          setTimeout(() => setIsInitialized(true), 50)
        }}
        className={`products-carousel ${!isInitialized ? "initializing" : ""}`}
        breakpoints={{
          0: { slidesPerView: 1.2 },
          640: { slidesPerView: 1.3 },
          768: { slidesPerView: 1.6 },
          1024: { slidesPerView: 1.6 },
          1280: { slidesPerView: 1.6 },
        }}
      >
        {sliders.map((slider, index) => (
          <SwiperSlide
            key={index}
            className={cn(
              "w-full",
              isInitialized ? "transition-all duration-300" : ""
              // REMOVE horizontal paddings if using centeredSlides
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
