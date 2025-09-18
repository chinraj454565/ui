"use client";
import CustomSwiper from "@/modules/common/components/custom-swiper";
import SectionHeading from "@/modules/landing/components/section-heading";
import { FC, useState } from "react";
import { default as DSwiper } from "swiper";
import { useParentCategory } from "../queries/use-parent-categories";
import SwiperCategoryCard from "../components/swiper-category-card";
import { categories } from "../data/categories";

interface TopCategorySectionProps {}

const TopCategorySection: FC<TopCategorySectionProps> = () => {
  const [swiper, setSwiper] = useState<DSwiper | null>(null);
  const page = 1;
  const limit = 10;
  const params = { page, limit };

  const shimmerCards = Array.from({ length: limit }, (_, i) => (
    <div
      key={i}
      className="w-[220px] h-[260px] bg-white shadow-faint rounded-lg overflow-hidden animate-pulse"
    >
      <div className="w-full h-[220px] bg-gray-200" />
      <div className="h-6 mt-3 mx-6 rounded bg-gray-200" />
    </div>
  ));

  return (
    <div className="container">
      <div className="flex items-center justify-between">
        <SectionHeading title="Categories" />
      </div>

      <CustomSwiper
        swiperSlideProps={{ className: "w-[240px] mb-8 mt-4" }}
        swiperOptions={{
          controller: { control: swiper },
          onSwiper: (swiper) => setSwiper(swiper as DSwiper),
        }}
      >
        {categories?.map((category) => (
          <SwiperCategoryCard
            key={category.id}
            image={category.image ?? ""}
            name={category.name ?? ""}
            url={category.url ?? ""}
          />
        ))}
      </CustomSwiper>
    </div>
  );
};

export default TopCategorySection;
