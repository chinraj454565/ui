"use client";
import { useEffect, useState, type FC } from "react";

import { cn } from "@/libs/cn";
import Image from "next/image";
import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { coupons } from "../data/coupons";
import OImage from "@/modules/common/components/o-image";

interface CouponSliderProps {}

const CouponSlider: FC<CouponSliderProps> = () => {
  const [isInitialized, setIsInitialized] = useState(false);

  const activeSliders = coupons;

  const adjustedSliders =
    activeSliders.length < 3
      ? [...activeSliders, ...activeSliders.slice(0, 3 - activeSliders.length)]
      : activeSliders;

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsInitialized(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  if (adjustedSliders.length === 0) {
    return null;
  }

  return (
    <div className="relative w-full my-[6px] container mx-auto pb-2 md:pb-8  hidden md:block">
      <Swiper
        modules={[Pagination, Autoplay]}
        // navigation
        pagination={{
          clickable: true,
          bulletClass: "landing-pagination-bullet",
          bulletActiveClass: "landing-pagination-bullet-active",
        }}
        // autoplay={{
        //   delay: 4000,
        //   disableOnInteraction: false,
        // }}
        // loop={adjustedSliders.length > 1}
        centeredSlides={true}
        speed={800}
        spaceBetween={10}
        slidesPerView={1}
        onInit={() => setTimeout(() => setIsInitialized(true), 50)}
        className={`landing-carousel ${!isInitialized ? "initializing" : ""}`}
      >
        {adjustedSliders.map((slider, index) => (
          <SwiperSlide
            key={`${slider.id}-${index}`}
            className={cn(
              "w-full",
              isInitialized ? "transition-all duration-300" : ""
            )}
          >
            {slider?.onlyImage ? (
              <OImage
                src={slider.image}
                alt={"Coupon"}
                width={1240}
                height={200}
                className="w-full aspect-[1240/200]  rounded-lg"
              />
            ) : (
              <div className="bg-gradient-to-r my-5 md:my-10 from-[#30749D] to-[#304E87] relative rounded-lg p-3 h-[40px] sm:h-[60px] md:h-[80px] lg:h-[100px]">
                <div className="container max-w-6xl flex justify-between">
                  <Image
                    className="absolute 
    w-[140px] h-[140px] -top-[40px] 
    md:w-[200px] md:h-[200px] md:-top-[60px] 
    lg:w-[250px] lg:h-[250px] lg:-top-[70px]"
                    src={slider.image}
                    unoptimized
                    alt={"Coupon"}
                    width={250}
                    height={250}
                  />
                  <div className="absolute left-1/2 text-white text-2xl [&_span]:text-4xl [&_span]:font-bold font-semibold top-1/2 -translate-x-1/2 -translate-y-1/2">
                    {slider.label}
                  </div>

                  <div className="absolute right-10 top-1/2 -translate-y-1/2">
                    {slider.guide}
                  </div>
                </div>
              </div>
            )}
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default CouponSlider;
