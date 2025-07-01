"use client"
import { type FC } from "react"

import { Navigation } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import SwiperOfferCard from "../components/swiper-offer-card"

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

const offers = [
  {
    image: "/offers/mens-routine.png",
    title: "UPTO 35% OFF",
    subtitle: "K-Beauty for Every Man",
    link: "/search?q=mens",
    textColor: "white",
  },
  {
    image: "/offers/under-999.png",
    title: "UPTO 40% OFF",
    subtitle: "K-Beauty Under ₹999",
    link: "/search?q=&minPrice=0&maxPrice=999",
    textColor: "white",
  },
  {
    image: "/offers/dehydrated-and-dry.png",
    title: "UPTO 40% OFF",
    subtitle: "Dry/Dull/Dehydrated/Tired Skin Routine",
    link: '/search?q=&attributes={"SKIN_CON":["Hydrating+Dry+Skin+Care+Products"],"SKIN_TY":["Dry"]}',
    textColor: "white",
  },
  {
    image: "/offers/melasma-pigmentation.png",
    title: "UPTO 40% OFF",
    subtitle: "Pigmentation/Melasma/Dark Spots Routine",
    link: '/search?q=&attributes={"SKIN_CON":["Pigmentation"]}',
    textColor: "white",
  },
  {
    image: "/offers/brighter-skin.png",
    title: "UPTO 40% OFF",
    subtitle: "Brighter & Glowing Skin Routine",
    link: "/product/cosrx-the-vitamin-c-23-serum-20ml",
    textColor: "white",
  },
  {
    image: "/offers/last-chance-deals.png",
    title: "UPTO 40% OFF",
    subtitle: "COSRX Best Sellers",
    link: "/brands/cosrx?sortBy=best-selling",
    textColor: "white",
  },
]

interface OffersCarouselProps {}

const OffersCarousel: FC<OffersCarouselProps> = () => {
  return (
    <div className='container '>
      {/* <h2 className='text-center text-2xl font-bold mb-4'>
        IN FOCUS: SKINCARE ESSENTIALS
      </h2> */}
      <Swiper
        modules={[Navigation]}
        className='products-carousel'
        navigation={true}
        slidesPerView={"auto"}
        spaceBetween={5}
      >
        {offers.map((offer, index) => (
          <SwiperSlide className='h-auto w-[315px] md:w-[545px]' key={index}>
            <SwiperOfferCard
              image={offer.image || ""}
              title={offer.title || ""}
              subtitle={offer.subtitle || ""}
              link={offer.link || ""}
              textColor={offer.textColor || ""}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  )
}

export default OffersCarousel
