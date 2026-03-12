"use client";
import { buttonColors } from "@/components/data/bg-color";
import { getAsset } from "@/libs/util";
import { useBrands } from "@/modules/brands/queries/use-brands";
import CustomSwiper from "@/modules/common/components/custom-swiper";
import ProductCard from "@/modules/common/components/product-card/product-card";
import ProductCardLoader from "@/modules/common/components/product-card/product-card-loader";
import SectionHeading from "@/modules/landing/components/section-heading";
import { useSearchProducts } from "@/modules/old-search/queries/use-search";
import { useProducts } from "@/modules/product/queries/use-products";
import SearchCard from "@/modules/search/components/search-card";
import { Avatar } from "@mantine/core";
import Link from "next/link";
import { FC, useState } from "react";
import { default as DSwiper } from "swiper";

interface LimitedTimeDealsSectionProps {}

const LimitedTimeDealsSection: FC<LimitedTimeDealsSectionProps> = () => {
  const { data: products, isLoading } = useSearchProducts({
    limit: "10",
    page: "1",
    tag: "limited-time-deals",

  });
  const [swiper, setSwiper] = useState<DSwiper | null>(null);

  return (
    <div className="container py-4  my-5">
      <div className="rounded-lg">
        <div className="flex justify-between items-center">
          <SectionHeading title="Limited-Time Deals" />
        </div>

        <div className="flex flex-col md:flex-row h-auto md:h-[410px]">
          <div className="flex-1 w-full bg-white md:h-[410px] pb-3 h-auto  max-h-[500px] lg:max-h-[450px] w-[180px] md:w-[199px]">
            <CustomSwiper
              className=" bg-white"
              swiperSlideProps={{
                className: "w-[245px] py-2 px-1 !mr-3",
              }}
              id="limited-time-deals"
              swiperOptions={{
                controller: {
                  control: swiper,
                },
                onSwiper: (swiper) => {
                  setSwiper(swiper);
                },
                spaceBetween: 12,
              }}
            >
              {isLoading
                ? Array.from({ length: 10 }).map((_, index) => {
                    return <ProductCardLoader key={index} />;
                  })
                : products?.pages[0].data?.data?.products?.map(
                    (product, index) => {
                      const bgColor = buttonColors[index % buttonColors.length];

                      return (
                        <ProductCard
                          product={product}
                          key={index}
                          bgColor={bgColor}
                          heightClass="h-[200px]"
                        />
                      );
                    }
                  ) || []}
            </CustomSwiper>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LimitedTimeDealsSection;
