"use client";
import CustomSwiper from "@/modules/common/components/custom-swiper";
import SectionHeading from "@/modules/landing/components/section-heading";
import { useDynamicLink } from "@/modules/dynamic-link/queries/use-dynamic-link";
import { FC, useState } from "react";
import { default as DSwiper } from "swiper";
import Skeleton from "@/modules/common/components/dynamic-skeleton/skeleton";
import SwiperSkinCareCard from "@/modules/whats-new/components/swiper-skincare-Icon-card";

interface TopCategorySectionProps {}

const TopCategorySection: FC<TopCategorySectionProps> = () => {
  const [swiper, setSwiper] = useState<DSwiper | null>(null);
  const { data, isLoading } = useDynamicLink({
    slug: "web-make-up-above-fan-favourite-brands",
  });

  // Create an array of skeletons for loading state
  const skeletonItems = Array.from({ length: 6 });

  return (
    <div className="container">
      <div className="flex items-center justify-between">
        <SectionHeading title="Top Category" />
      </div>

      <CustomSwiper
        swiperSlideProps={{ className: "w-[240px] mb-8 mt-5" }}
        swiperOptions={{
          controller: { control: swiper },
          onSwiper: (swiper) => setSwiper(swiper as DSwiper),
        }}
      >
        {isLoading
          ? skeletonItems.map((_, index) => (
              <div
                key={index}
                className="w-[223px] h-[270px] bg-white shadow-faint rounded-lg overflow-hidden"
              >
                <Skeleton height={217} width="100%" />
                <div className="p-4 text-center">
                  <Skeleton height={18} width="70%" className="mx-auto mb-2" />
                </div>
              </div>
            ))
          : data?.data?.links?.map((category, index) => (
              <SwiperSkinCareCard
                key={index}
                image={category.image || ""}
                name={category.text || ""}
                url={category.url || ""}
                desc={category.metadata?.des || ""}
              />
            ))}
      </CustomSwiper>
    </div>
  );
};

export default TopCategorySection;
