"use client"
import { type FC } from "react"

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
  return (
    <div className='relative w-full max-w-[1800px] mx-auto px-2 md:px-6 mt-2'>
      <Swiper
        modules={[Navigation]}
        navigation
        slidesPerView='auto'
        centeredSlides
        spaceBetween={10}
        loop
        speed={1000}
        className='products-carousel'
      >
        {sliders.map((slider, index) => (
          <SwiperSlide
            key={index}
            className='!w-[70%] md:!w-[60%] xl:!w-[50%] flex justify-center items-center transition-all duration-300'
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
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  )
}

export default ProductsCarousel
