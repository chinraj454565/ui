"use client";

import OImage from "@/modules/common/components/o-image";
import { IBanner } from "@/modules/types/banner";
import { useEffect, useState, type FC } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { cn } from "@/libs/cn";
import BannerCard from "./banner-card";

interface CategoryBannerProps {
  banners: IBanner[];
}

const BannerSwiper: FC<CategoryBannerProps> = ({ banners }) => {
  const [isInitialized, setIsInitialized] = useState(false);

  return (
    <div className="relative w-full my-[6px] container mx-auto pb-8">
      <Swiper
        modules={[Pagination, Autoplay]}
        pagination={{
          clickable: true,
          bulletClass: "landing-pagination-bullet",
          bulletActiveClass: "landing-pagination-bullet-active",
        }}
        autoplay={{
          delay: 4000,
          disableOnInteraction: false,
        }}
        loop={banners.length > 1}
        centeredSlides
        speed={800}
        spaceBetween={10}
        slidesPerView={1}
        onInit={() => setTimeout(() => setIsInitialized(true), 50)}
        className={`landing-carousel ${!isInitialized ? "initializing" : ""}`}
      >
        {banners.map((slider, index) => (
          <SwiperSlide
            key={`${slider.id}-${index}`}
            className={cn(
              "w-full aspect-[1240/296]",
              isInitialized ? "transition-all duration-300" : "",
            )}
          >
            <BannerCard
              image={slider.image}
              link={slider.url ?? slider.link ?? ""}
              alt={slider.id}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default BannerSwiper;
