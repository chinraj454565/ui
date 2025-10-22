"use client";
import { useEffect, useState, useMemo, type FC } from "react";

import { cn } from "@/libs/cn";
import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import OImage from "@/modules/common/components/o-image";
import { useDynamicLink } from "@/modules/dynamic-link/queries/use-dynamic-link";
import Link from "next/link";
import Image from "next/image";

interface CouponSliderProps {}

const CouponSlider: FC<CouponSliderProps> = () => {
  const [isInitialized, setIsInitialized] = useState(false);
  const { data } = useDynamicLink({
    slug: "web-above-shop-by-concern",
  });

  const adjustedSliders = useMemo(() => {
    const activeSliders = data?.data?.links || [];

    if (activeSliders.length === 0) {
      return [];
    }

    // // Duplicate sliders if less than 3 for better carousel experience
    // if (activeSliders.length < 3) {
    //   return [
    //     ...activeSliders,
    //     ...activeSliders.slice(0, 3 - activeSliders.length),
    //   ];
    // }

    return activeSliders;
  }, [data?.data?.links]);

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
            <Link
              href={slider.url || "#"}
              target="_blank"
              className="block w-full"
            >
              <Image
                src={slider.image}
                alt={slider.text || "Coupon"}
                width={1240}
                height={200}
                className="w-full aspect-[1240/200] rounded-lg"
              />
            </Link>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default CouponSlider;
