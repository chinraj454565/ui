"use client"
import { useState, type FC } from "react"

import { ILandingSlider } from "@/modules/types/landing-slider"
import { Navigation } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import SwiperProductCard from "../components/swiper-product-card"
import { cn } from "@/libs/cn"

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
  return (
    <div className='relative w-full  mt-2'>
      <Swiper
        modules={[Navigation]}
        navigation
        centeredSlides={false}
        spaceBetween={0}
        loop
        speed={1000}
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        className='products-carousel'
        breakpoints={{
          0: { slidesPerView: 1 },
          640: { slidesPerView: 1 },
          768: { slidesPerView: 1.2 },
          1024: { slidesPerView: 1.6 },
          1280: { slidesPerView: 2 },
        }}
      >
        {sliders.map((slider, index) => (
          <SwiperSlide
            key={index}
            className={cn(
              "transition-all duration-300",
              "w-full",
              "sm:px-2 md:px-4 xl:px-6"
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
