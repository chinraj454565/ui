"use client"
import { type FC } from "react"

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

interface ProductsCarouselProps {}

const ProductsCarousel: FC<ProductsCarouselProps> = () => {
  return (
    <div className='container !max-w-[2100px]'>
      <Swiper
        modules={[Navigation]}
        className='products-carousel'
        navigation={true}
        slidesPerView={"auto"}
        spaceBetween={10}
        // breakpoints={{
        //   640: {
        //     slidesPerView: 1.5,
        //   },
        //   768: {
        //     slidesPerView: 2.2,
        //   },
        //   1024: {
        //     slidesPerView: 2.5,
        //   },
        //   1280: {
        //     slidesPerView: 3.5,
        //   },
        //   1920: {
        //     slidesPerView: 3.5,
        //   },
        //   2560: {
        //     slidesPerView: 6,
        //   },
        // }}
      >
        {banners.map((banner, index) => (
          <SwiperSlide className='h-auto w-[315px] md:w-[545px]' key={index}>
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
