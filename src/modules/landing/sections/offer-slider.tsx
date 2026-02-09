"use client";
import CustomSwiper from "@/modules/common/components/custom-swiper";
import { FC, useState } from "react";
import { default as DSwiper } from "swiper";
import OfferSliderCard from "../components/offer-slider-card";
import { useDynamicLink } from "@/modules/dynamic-link/queries/use-dynamic-link";
import SectionHeading from "../components/section-heading";

interface OfferSliderProps { }

const OfferSlider: FC<OfferSliderProps> = () => {
  const [swiper, setSwiper] = useState<DSwiper | null>(null);
  const { data } = useDynamicLink({
    slug: "web-shop-by-concern-2nd-row",
  });
  return (
    <div className="container mt-4 md:mt-8">
      {data?.data?.title ? (
        <div className="flex items-center justify-between">
          <SectionHeading title={data?.data?.title} />
        </div>
      ) : null}
      <CustomSwiper
        swiperSlideProps={{ className: "w-[360px] mt-4" }}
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
          />
        ))}
      </CustomSwiper>
    </div>
  );
};

export default OfferSlider;
