"use client";

import { FC, useState } from "react";
import { buttonColors } from "@/components/data/bg-color";
import CustomSwiper from "@/modules/common/components/custom-swiper";
import SectionHeading from "@/modules/landing/components/section-heading";
import ProductCard from "@/modules/common/components/product-card/product-card";
import ProductCardLoader from "@/modules/common/components/product-card/product-card-loader";
import { useDynamicProductListing } from "@/modules/search/queries/use-dynamic-product-listing";
import { default as DSwiper } from "swiper";

interface BeautyBarnBestsellersProps {
  disabled?: "enable" | "disable";
}

const BeautyBarnBestsellers: FC<BeautyBarnBestsellersProps> = ({ disabled = "enable" }) => {
  const slug = "web-bestseller-beauty-barn-bestsellers";
  const { data, isLoading } = useDynamicProductListing(slug);
  const [swiper, setSwiper] = useState<DSwiper | null>(null);

  const products = data?.data?.data?.products || [];
  const listingTitle = data?.data?.data?.listing?.title || "Our Bestseller";

  return (
    <div className="container py-4 my-5">
      <div className="rounded-lg">
        {/* Section Header */}
        <div className="flex justify-between items-center">
          <SectionHeading title={listingTitle} />
        </div>

        {/* Product Carousel */}
        <div className="flex flex-col md:flex-row h-auto md:h-[410px]">
          <div className="flex-1 w-full bg-white md:h-[410px] pb-3 h-auto max-h-[500px] lg:max-h-[450px] w-[180px] md:w-[199px]">
            <CustomSwiper
              className="bg-white"
              swiperSlideProps={{
                className: "w-[245px] py-2 px-1 !mr-3",
              }}
              id="newly-launched"
              swiperOptions={{
                controller: { control: swiper },
                onSwiper: (swiper) => setSwiper(swiper),
                spaceBetween: 12,
              }}
            >
              {isLoading
                ? Array.from({ length: 10 }).map((_, index) => (
                    <ProductCardLoader key={index} />
                  ))
                : products.map((product: any, index: number) => {
                    const bgColor = buttonColors[index % buttonColors.length];
                    return (
                      <ProductCard
                        key={index}
                        product={product}
                        bgColor={bgColor}
                        heightClass="h-[200px]"
                      />
                    );
                  })}
            </CustomSwiper>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BeautyBarnBestsellers;
