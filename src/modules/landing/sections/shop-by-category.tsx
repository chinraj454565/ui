"use client";
import CustomSwiper from "@/modules/common/components/custom-swiper";
import { FC, useState } from "react";
import { default as DSwiper } from "swiper";
import SectionHeading from "../components/section-heading";
import SwiperCategoryCard from "../components/swiper-category-card";
import { shopByCategories } from "../data/shop-by-category";
import Link from "next/link";
import { LuChevronRight } from "react-icons/lu";
import { useDynamicLink } from "@/modules/dynamic-link/queries/use-dynamic-link";
import SwiperCategoryCardLoader from "../components/swiper-category-card-loader";

interface ShopByCategorySectionProps {}

const ShopByCategorySection: FC<ShopByCategorySectionProps> = () => {
  const [swiper, setSwiper] = useState<DSwiper | null>(null);
  const { data, isLoading } = useDynamicLink({
    slug: "top-categories",
  });
  return (
    <div className="container mb-0 sm:mb-5">
      <div className="flex items-center  justify-between">
        <SectionHeading loading={isLoading} title={data?.data?.title || ""} />
        <Link
          href="/categories"
          className="flex items-center gap-2 font-medium"
        >
          View all <LuChevronRight />
        </Link>
      </div>
      <CustomSwiper
        swiperSlideProps={{ className: "w-[240px] mb-8 mt-4" }}
        swiperOptions={{
          controller: {
            control: swiper,
          },
          onSwiper: (swiper) => {
            setSwiper(swiper as DSwiper);
          },
        }}
      >
        {isLoading
          ? Array.from({ length: 5 }).map((_, index) => (
              <SwiperCategoryCardLoader key={index} />
            ))
          : data?.data?.links.map((category, index) => (
              <SwiperCategoryCard
                key={index}
                image={category.image || ""}
                name={category.text}
                url={
                  index === 4 ? "/product-tag/trending-now" : category.url || ""
                }
              />
            ))}
      </CustomSwiper>
    </div>
  );
};

export default ShopByCategorySection;
