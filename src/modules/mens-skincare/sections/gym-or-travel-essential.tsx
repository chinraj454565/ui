"use client";

import CustomSwiper from "@/modules/common/components/custom-swiper";
import ProductHorizontalCard from "@/modules/common/components/product-horizontal-card/product-card";
import ProductHorizontalCardLoader from "@/modules/common/components/product-horizontal-card/product-card-loader";
import SectionHeading from "@/modules/landing/components/section-heading";
import { useDynamicProductListing } from "@/modules/search/queries/use-dynamic-product-listing";
import { FC, useState } from "react";
import { default as DSwiper } from "swiper";

interface GymOrTravelEssentialSectionProps {
  disabled?: "enable" | "disable";
}

const GymOrTravelEssentialSection: FC<GymOrTravelEssentialSectionProps> = ({
  disabled = "enable",
}) => {
  const slug = "web-mens-skincare-gym-or-travel-essential";
  const { data, isLoading } = useDynamicProductListing(slug);

  const [swiper1, setSwiper1] = useState<DSwiper | null>(null);
  const [swiper2, setSwiper2] = useState<DSwiper | null>(null);

  const products = data?.data?.data?.products || [];
  const title = data?.data?.data?.listing?.title || "Best Value Bundles";

  const bgColors = [
    "#FDF4DD",
    "#FFF2F2",
    "#FBEBE0",
    "#FFD4DA",
    "#E2F2FF",
    "#F4FFCE",
    "#DDFFFB",
  ];

  // SPLIT DATA INTO TWO SETS OF 10
  const firstTen = products.slice(0, 10);
  const secondTen = products.slice(10, 20);

  return (
    <div className="container mt-6">
      <div className="flex items-center justify-between">
        <SectionHeading title={title} />
      </div>

      {/* Swiper 1 — FIRST 10 PRODUCTS */}
      <CustomSwiper
        swiperSlideProps={{ className: "w-[340px] my-2" }}
        swiperOptions={{
          controller: { control: swiper1 },
          spaceBetween: 20,
          onSwiper: (swiper) => setSwiper1(swiper as DSwiper),
        }}
      >
        {isLoading
          ? Array.from({ length: 10 }).map((_, index) => (
              <ProductHorizontalCardLoader key={index} />
            ))
          : firstTen.map((product: any, index: number) => (
              <ProductHorizontalCard
                key={index}
                product={product}
                bgColor={bgColors[index % bgColors.length]}
              />
            ))}
      </CustomSwiper>

      {/* Swiper 2 — NEXT 10 PRODUCTS */}
      <CustomSwiper
        swiperSlideProps={{ className: "w-[340px] my-2" }}
        swiperOptions={{
          controller: { control: swiper2 },
          spaceBetween: 20,
          onSwiper: (swiper) => setSwiper2(swiper as DSwiper),
        }}
      >
        {isLoading
          ? Array.from({ length: 10 }).map((_, index) => (
              <ProductHorizontalCardLoader key={index} />
            ))
          : secondTen.map((product: any, index: number) => (
              <ProductHorizontalCard
                key={index}
                product={product}
                bgColor={bgColors[index % bgColors.length]}
              />
            ))}
      </CustomSwiper>
    </div>
  );
};

export default GymOrTravelEssentialSection;
