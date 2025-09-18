"use client";
import { useEffect, useState, type FC } from "react";

import { cn } from "@/libs/cn";
import {
  ILandingSlider,
  LandingSliderStatusEnum,
} from "@/modules/types/landing-slider";
import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import CarouselCard from "./carousel-card";
import { useMediaQuery } from "@mantine/hooks";

interface CarouselProps {
  sliders: Partial<ILandingSlider>[];
  sliderClassName?: string;
}

const Carousel: FC<CarouselProps> = ({
  sliders,
  sliderClassName = "w-full h-[200px] md:h-[350px] lg:h-[467px]",
}) => {
  const isMobile = useMediaQuery("(max-width: 768px)");
  const [isInitialized, setIsInitialized] = useState(false);

  // Filter only active sliders with images and URLs
  const activeSliders = sliders;

  // Clone slides if fewer than 3 to prevent white gaps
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
    <div className="relative w-full my-[6px] container mx-auto pb-8">
      <Swiper
        modules={[Pagination, Autoplay]}
        // navigation
        pagination={{
          clickable: true,
          bulletClass: "landing-pagination-bullet",
          bulletActiveClass: "landing-pagination-bullet-active",
        }}
        autoplay={{
          delay: 4000,
          disableOnInteraction: false,
        }}
        centeredSlides={true}
        centeredSlidesBounds={true}
        speed={800}
        spaceBetween={isMobile ? 15 : 10}
        slidesPerView={isMobile ? 1.4 : 1}
        onInit={() => setTimeout(() => setIsInitialized(true), 50)}
        className={`landing-carousel ${!isInitialized ? "initializing" : ""}`}
      >
        {adjustedSliders.map((slider, index) => (
          <SwiperSlide
            key={`${slider.id}-${index}`}
            className={cn(
              sliderClassName,
              isInitialized ? "transition-all duration-300" : ""
            )}
          >
            <CarouselCard
              image={slider.image!}
              link={slider.url!}
              alt={slider?.title ?? "alt"}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Carousel;
