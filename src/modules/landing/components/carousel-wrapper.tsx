"use client";

import { useMediaQuery } from "@mantine/hooks";
import { useMemo, type FC } from "react";
import Carousel from "../components/carousel";
import {
  ILandingSlider,
  LandingSliderPlatformEnum,
} from "@/modules/types/landing-slider";

interface CarouselWrapperProps {
  sliders: ILandingSlider[];
}

const CarouselWrapper: FC<CarouselWrapperProps> = ({ sliders }) => {
  const isMobile = useMediaQuery("(max-width: 768px)");

  // Normalize sliders to an array at the top level
  const safeSliders = Array.isArray(sliders) ? sliders : [];

  // Call useMemo unconditionally at the top level
  const filteredSliders = useMemo(() => {
    // If there are no sliders, return an empty array
    if (safeSliders.length === 0) {
      return [];
    }

    // Filter based on the device platform
    return safeSliders.filter((slider) =>
      isMobile
        ? slider.platform === LandingSliderPlatformEnum.MOBILE
        : slider.platform === LandingSliderPlatformEnum.WEB
    );
  }, [safeSliders, isMobile]);

  // Now, conditionally render based on the result
  if (filteredSliders.length === 0) {
    return null;
  }

  return (
    <Carousel
      sliderClassName="w-full aspect-[1/1] md:aspect-[1784/672]"
      sliders={filteredSliders}
    />
  );
};

export default CarouselWrapper;
