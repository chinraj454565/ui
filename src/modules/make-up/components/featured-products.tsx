"use client";

import { FC, useState } from "react";
import { buttonColors } from "@/components/data/bg-color";
import CustomSwiper from "@/modules/common/components/custom-swiper";
import SectionHeading from "@/modules/landing/components/section-heading";
import ProductCard from "@/modules/common/components/product-card/product-card";
import ProductCardLoader from "@/modules/common/components/product-card/product-card-loader";
import { useDynamicProductListing } from "@/modules/search/queries/use-dynamic-product-listing";
import { default as DSwiper } from "swiper";

interface FeaturedProductsProps {
  disabled?: "enable" | "disable";
}

const FeaturedProductsSection: FC<FeaturedProductsProps> = ({ disabled = "enable" }) => {
  const slug = "web-make-up-featured-products";
  const { data, isLoading } = useDynamicProductListing(slug);
  const [swiper, setSwiper] = useState<DSwiper | null>(null);

  const products = data?.data?.data?.products || [];
  const listingTitle = data?.data?.data?.listing?.title || "Featured Products";

  return (
    <div className="container py-6">
      {/* Heading */}
      <div className="flex justify-between items-center mb-4">
        <SectionHeading title={listingTitle} />
      </div>

      {/* Swiper */}
      <CustomSwiper
        className="bg-transparent"
        id="featured-products"
        swiperSlideProps={{
          className: "w-[245px] !mr-4", 
        }}
        swiperOptions={{
          controller: { control: swiper },
          onSwiper: (swiper) => setSwiper(swiper),
          slidesPerView: "auto",
          spaceBetween: 16, 
        }}
      >
        {isLoading
          ? Array.from({ length: 6 }).map((_, index) => (
              <ProductCardLoader key={index} />
            ))
          : products.map((product: any, index: number) => {
              const bgColor = buttonColors[index % buttonColors.length];
              return (
                <ProductCard
                  key={index}
                  product={product}
                  bgColor={bgColor}
                  heightClass="h-[240px]" 
                />
              );
            })}
      </CustomSwiper>
    </div>
  );
};

export default FeaturedProductsSection;
