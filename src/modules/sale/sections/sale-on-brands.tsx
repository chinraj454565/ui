"use client";

import { FC, useState } from "react";
import SectionHeading from "@/modules/landing/components/section-heading";
import { useDynamicLink } from "@/modules/dynamic-link/queries/use-dynamic-link";
import CustomSwiper from "@/modules/common/components/custom-swiper";
import Skeleton from "@/modules/common/components/dynamic-skeleton/skeleton";
import { default as DSwiper } from "swiper";
import { IDynamicLink } from "@/api/clients/DynamicLinkClient";
import SwiperSkinCareCard from "../components/swiper-skincare-Icon-card";

interface SaleOnBrandsProps {}

const SaleOnBrands: FC<SaleOnBrandsProps> = () => {
  const [swiper, setSwiper] = useState<DSwiper | null>(null);

  const { data, isLoading } = useDynamicLink({
    slug: "web-sale-sale-on-brands",
  });

  const brands: IDynamicLink[] = data?.data?.links ?? [];

  // Skeletons for loading state
  const skeletonItems = Array.from({ length: 6 });

  if (!isLoading && !brands.length) return null;

  return (
    <div className="container">
      <SectionHeading
                title={data?.data?.title || "Sale on Brands"}
              />

      <CustomSwiper
        swiperSlideProps={{
          className: "w-[240px] mb-8 mt-5",
        }}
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
                  <Skeleton height={18} width="70%" className="mx-auto" />
                </div>
              </div>
            ))
          : brands.map((brand) => (
              <SwiperSkinCareCard
                key={brand.id}
                image={brand.image || "/no-image.jpg"}
                name={brand.text || ""}
                url={brand.url || "#"}
                desc={brand.metadata?.des || ""}
              />
            ))}
      </CustomSwiper>
    </div>
  );
};

export default SaleOnBrands;
