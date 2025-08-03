"use client"
import CustomSwiper from "@/modules/common/components/custom-swiper"
import { FC, useState } from "react"
import { default as DSwiper } from "swiper"
import OfferSliderCard from "../components/offer-slider-card"
import { offerSlider } from "../data/offer-slider"

interface OfferSliderProps {}

const OfferSlider: FC<OfferSliderProps> = () => {
  const [swiper, setSwiper] = useState<DSwiper | null>(null)
  return (
    <div className='container mt-8 md:mt-12'>
      <CustomSwiper
        swiperSlideProps={{ className: "w-[360px] " }}
        swiperOptions={{
          controller: {
            control: swiper,
          },
          onSwiper: (swiper) => {
            setSwiper(swiper as DSwiper)
          },
        }}
      >
        {offerSlider.map((offer, index) => (
          <OfferSliderCard
            key={index}
            image={offer.image || ""}
            url={offer.url || ""}
          />
        ))}
      </CustomSwiper>
    </div>
  )
}

export default OfferSlider
