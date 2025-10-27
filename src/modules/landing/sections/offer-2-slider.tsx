"use client";
import CustomSwiper from "@/modules/common/components/custom-swiper";
import { FC, useState } from "react";
import { default as DSwiper } from "swiper";
import OfferSliderCard from "../components/offer-slider-card";
import { offer2Slider } from "../data/offer-2-slider";
import { useDynamicLink } from "@/modules/dynamic-link/queries/use-dynamic-link";

interface Offer2SliderProps {}

const Offer2Slider: FC<Offer2SliderProps> = () => {
  const [swiper, setSwiper] = useState<DSwiper | null>(null);
  const { data } = useDynamicLink({
    slug: "web-landing-shop-by-brands-2nd-row",
  });
  return (
    <div className="container mt-10">
      <CustomSwiper
        swiperSlideProps={{ className: "w-[360px] " }}
        swiperOptions={{
          controller: {
            control: swiper,
          },
          onSwiper: (swiper) => {
            setSwiper(swiper as DSwiper);
          },
        }}
      >
        {data?.data?.links?.map((offer, index) => (
          <OfferSliderCard
            key={index}
            image={offer.image || ""}
            url={offer.url || ""}
            showCta={false}
          />
        ))}
      </CustomSwiper>
    </div>
  );
};

export default Offer2Slider;
