"use client"
import { type FC } from "react"

import { Navigation } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import SwiperProductCard from "../common/swiper-product-card"

const banners = [
  {
    color: "bg-primary text-white",
    image:
      "https://beautybarn.in/wp-content/uploads/2024/07/double_cleanse_like_a_pro.jpg",
    title: "Gentle Black Cleansing Puff",
    description: "Double cleanse like a pro",

    link: "/product",
    price: "6",
  },
  {
    color: "bg-stone-500 text-white",
    image:
      "https://beautybarn.in/wp-content/uploads/2024/07/Im-from-Ginseng-Mask-Desktop-Banner.jpg",
    title: "I’m from Ginseng Mask 120g",
    description:
      "I’m from Ginseng Mask 120g | FREE CO2 CARBOXY THERAPY FACIAL BRUSH",
    link: "/product",
    price: "6",
  },
  {
    color: "bg-green-500 text-white",
    image: "https://beautybarn.in/wp-content/uploads/2024/07/website__21_.jpg",
    title: "New Farmacy Honey Vanilla Cream",
    description: "The Fan Fave formula in a limited edition scent",
    link: "/product",
    price: "6",
  },
  {
    color: "bg-primary text-white",
    image:
      "https://beautybarn.in/wp-content/uploads/2024/07/double_cleanse_like_a_pro.jpg",
    title: "Gentle Black Cleansing Puff",
    description: "Double cleanse like a pro",

    link: "/product",
    price: "6",
  },
]

interface ProductsCarouselProps {}

const ProductsCarousel: FC<ProductsCarouselProps> = () => {
  return (
    <div className='container !max-w-[2100px]'>
      <Swiper
        modules={[Navigation]}
        navigation={true}
        slidesPerView={1.5}
        spaceBetween={10}
        breakpoints={{
          640: {
            slidesPerView: 1.5,
          },
          768: {
            slidesPerView: 2.2,
          },
          1024: {
            slidesPerView: 2.5,
          },
          1280: {
            slidesPerView: 3.5,
          },
          1920: {
            slidesPerView: 3.5,
          },
          2560: {
            slidesPerView: 6,
          },
        }}
      >
        {banners.map((banner, index) => (
          <SwiperSlide key={index}>
            <SwiperProductCard
              color={banner.color}
              image={banner.image}
              title={banner.title}
              description={banner.description}
              link={banner.link}
              price={banner?.price || "6"}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  )
}

export default ProductsCarousel
