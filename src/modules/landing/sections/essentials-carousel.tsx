"use client"
import { type FC } from "react"

import { Navigation } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import SwiperEssentialCard from "../components/essential-card"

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

const essentials = [
  {
    image: "/essentials/1.jpg",
    title: "Skincare On The Go",
    subtitle: "Travel-sized essentials for your skincare routine",
    link: "/product-tag/travel-kits-minis?q=Travel+Kits+Minis",
    textColor: "white",
    shopText: "Shop Minis",
  },
  {
    image: "/essentials/2.jpg",
    title: "Multi-Masking Essentials",
    subtitle: "Target different skin concerns with masks",
    link: "/product-tag/masks?q=Masks",
    textColor: "white",
    shopText: "Shop Masks",
  },
  {
    image: "/essentials/3.jpg",
    title: "Top Sunscreen Picks",
    subtitle: "Daily UV protection for all skin types",
    link: "/product-tag/sunscreen?q=Sunscreen",
    textColor: "white",
  },
  {
    image: "/essentials/4.jpg",
    title: "The 10-Step Korean Skincare",
    subtitle: "Complete routine for glowing skin",
    link: "https://blog.beautybarn.in/10-step-korean-skincare-routine-for-glowing-skin",
    textColor: "white",
    shopText: "Read Now",
  },
]

interface EssentialsCarouselProps {}

const EssentialsCarousel: FC<EssentialsCarouselProps> = () => {
  return (
    <div className='container '>
      <h2 className='text-center text-2xl font-bold my-16 '>
        IN FOCUS: SKINCARE ESSENTIALS
      </h2>
      <Swiper
        modules={[Navigation]}
        className='products-carousel'
        navigation={true}
        slidesPerView={"auto"}
        spaceBetween={5}
      >
        {essentials.map((offer, index) => (
          <SwiperSlide
            className='h-auto w-[315px] lg:w-[308.2px] aspect-square'
            key={index}
          >
            <SwiperEssentialCard
              image={offer.image || ""}
              title={offer.title || ""}
              subtitle={offer.subtitle || ""}
              link={offer.link || ""}
              textColor={offer.textColor || ""}
              shopText={offer.shopText || ""}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  )
}

export default EssentialsCarousel
