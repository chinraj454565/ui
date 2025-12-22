
"use client";

import { useEffect, useMemo, useState } from "react";
import { default as DSwiper } from "swiper";
import CustomSwiper from "@/modules/common/components/custom-swiper";
import ProductHorizontalCard from "@/modules/common/components/product-horizontal-card/product-card";
import ProductHorizontalCardLoader from "@/modules/common/components/product-horizontal-card/product-card-loader";
import SectionHeading from "@/modules/landing/components/section-heading";
import BadgeCustom from "@/modules/landing/components/badge-custom";
import { useDynamicProductListing } from "@/modules/search/queries/use-dynamic-product-listing";
import { buttonColors } from "@/components/data/bg-color";

interface TrendingProductsSectionProps {}

const TrendingProducts: React.FC<TrendingProductsSectionProps> = () => {
  const slug = "web-make-up-trendings-products";
  const { data, isLoading } = useDynamicProductListing(slug);
  const [swiper, setSwiper] = useState<DSwiper | null>(null);
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const products = data?.data?.data?.products || [];
  const listingTitle = data?.data?.data?.listing?.title || "Shop By Discount";

  const tags =
    products
      ?.map((item: any) => item?.metadata?.tag)
      ?.filter(Boolean)
      ?.filter((tag: string, index: number, self: string[]) => self.indexOf(tag) === index) || [];

  useEffect(() => {
    if (tags.length > 0 && !selectedTag) {
      setSelectedTag(tags[0]);
    }
  }, [tags, selectedTag]);

  const filteredProducts = useMemo(() => {
    if (!selectedTag) return products;
    return products.filter((item: any) => item?.metadata?.tag === selectedTag);
  }, [products, selectedTag]);

  useEffect(() => {
    if (swiper) swiper.slideTo(0);
  }, [selectedTag, swiper]);

  return (
    <div className="container my-10">
      <div className="rounded-lg">
        {/* Section Heading */}
        <div className="flex justify-between items-center mb-4">
          <SectionHeading title={listingTitle} />
        </div>

        {/* Tag Badges */}
        <div className="flex flex-nowrap gap-2 overflow-x-auto pb-2 mb-2">
          {tags.length > 0 ? (
            tags.map((tag: string, index: number) => (
              <BadgeCustom
                key={index}
                label={tag}
                isActive={selectedTag === tag}
                onClick={() => setSelectedTag(tag)}
              />
            ))
          ) : (
            <p className="text-gray-500 text-sm">No tags available</p>
          )}
        </div>

        {/* Swiper Section */}
        <div className="flex flex-col md:flex-row h-auto mt-2">
          <div className="flex-1 w-full bg-white">
            <CustomSwiper
              className="bg-white"
              swiperSlideProps={{
                className: "w-[320px] py-1 px-1 !mr-3", // reduced vertical padding
              }}
              id="shop-by-discount"
              swiperOptions={{
                controller: { control: swiper },
                onSwiper: (swiper) => setSwiper(swiper),
                spaceBetween: 14, // slightly tighter spacing
              }}
            >
              {isLoading
                ? Array.from({ length: 8 }).map((_, index) => (
                    <ProductHorizontalCardLoader key={index} />
                  ))
                : filteredProducts.map((product: any, index: number) => {
                    const bgColor = buttonColors[index % buttonColors.length];
                    return (
                      <ProductHorizontalCard
                        key={product.id || index}
                        product={product}
                        bgColor={bgColor}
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

export default TrendingProducts;
