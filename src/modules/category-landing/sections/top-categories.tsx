"use client";
import CustomSwiper from "@/modules/common/components/custom-swiper";
import SectionHeading from "@/modules/landing/components/section-heading";
import { FC, useState } from "react";
import { default as DSwiper } from "swiper";
import { useParentCategory } from "../queries/use-parent-categories";
import SwiperCategoryCard from "../components/swiper-category-card";
import { useDynamicLink } from "@/modules/dynamic-link/queries/use-dynamic-link";

interface TopCategorySectionProps {}

const TopCategorySection: FC<TopCategorySectionProps> = () => {
  const [swiper, setSwiper] = useState<DSwiper | null>(null);
  const page = 1;
  const limit = 10;
  const params = { page, limit };
  const { data } = useDynamicLink({
    slug: "web-categories-top",
  });

  return (
    <div className="container">
      <div className="flex items-center justify-between">
        <SectionHeading title={data?.data?.title || "Top Categories"} />
      </div>

      <CustomSwiper
        swiperSlideProps={{ className: "w-[240px] mb-8 mt-4" }}
        swiperOptions={{
          controller: { control: swiper },
          onSwiper: (swiper) => setSwiper(swiper as DSwiper),
        }}
      >
        {data?.data?.links?.map((category) => (
          <SwiperCategoryCard
            key={category.id}
            image={category.image ?? ""}
            name={category.text ?? ""}
            url={category.url ?? ""}
          />
        ))}
      </CustomSwiper>
    </div>
  );
};

export default TopCategorySection;
