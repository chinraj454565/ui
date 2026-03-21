"use client";

import { buttonColors } from "@/components/data/bg-color";
import CustomSwiper from "@/modules/common/components/custom-swiper";
import ProductHorizontalCard from "@/modules/common/components/product-horizontal-card/product-card";
import ProductHorizontalCardLoader from "@/modules/common/components/product-horizontal-card/product-card-loader";
import { useDynamicProductGroups } from "@/modules/search/queries/use-dynamic-product-group";
import { useDynamicProductListing } from "@/modules/search/queries/use-dynamic-product-listing";
import { FC, useEffect, useState } from "react";
import { default as DSwiper } from "swiper";
import BadgeCustom from "../components/badge-custom";
import SectionHeading from "../components/section-heading";

interface BestSellerProductsSectionProps {
  disabled?: "enable" | "disable";
}

const GROUP_SLUG = "web-home-bestseller";
const LOADER_KEYS = [
  "best-seller-loader-1",
  "best-seller-loader-2",
  "best-seller-loader-3",
  "best-seller-loader-4",
  "best-seller-loader-5",
  "best-seller-loader-6",
  "best-seller-loader-7",
  "best-seller-loader-8",
  "best-seller-loader-9",
  "best-seller-loader-10",
];

const BestSellerProductsSection: FC<BestSellerProductsSectionProps> = () => {
  const [swiper, setSwiper] = useState<DSwiper | null>(null);
  const [activeSlug, setActiveSlug] = useState<string | null>(null);

  const { data: listings = [], isLoading: groupLoading } =
    useDynamicProductGroups(GROUP_SLUG);

  useEffect(() => {
    if (!listings.length) {
      setActiveSlug(null);
      return;
    }

    const activeListingExists = activeSlug
      ? listings.some((listing) => listing.slug === activeSlug)
      : false;

    if (!activeListingExists) {
      setActiveSlug(listings[0].slug);
    }
  }, [activeSlug, listings]);

  const { data: listingResponse, isLoading: listingLoading } =
    useDynamicProductListing(activeSlug ?? undefined);

  const products = listingResponse?.data?.data?.products ?? [];
  const isLoading = groupLoading || (!!activeSlug && listingLoading);

  useEffect(() => {
    if (swiper) {
      swiper.slideTo(0);
    }
  }, [activeSlug, swiper]);

  if (!groupLoading && listings.length === 0) {
    return null;
  }

  return (
    <div className="container mt-4 mb-0 sm:mt-8 sm:mb-6">
      <div className="flex items-center justify-between">
        <SectionHeading title="K-Beauty Bestsellers" />
      </div>

      <div className="mt-4 flex flex-nowrap gap-3 overflow-x-auto pb-2">
        {listings.map((listing) => (
          <BadgeCustom
            key={listing.slug}
            label={listing.title}
            isActive={activeSlug === listing.slug}
            onClick={() => setActiveSlug(listing.slug)}
          />
        ))}
      </div>

      <CustomSwiper
        swiperSlideProps={{ className: "w-[340px] my-1 md:my-2" }}
        swiperOptions={{
          spaceBetween: 20,
          onSwiper: (instance) => {
            setSwiper(instance as DSwiper);
          },
        }}
      >
        {isLoading
          ? LOADER_KEYS.map((loaderKey) => (
              <ProductHorizontalCardLoader key={loaderKey} />
            ))
          : products.map((product, index) => (
              <ProductHorizontalCard
                key={product.id}
                product={product}
                bgColor={buttonColors[index % buttonColors.length]}
              />
            ))}
      </CustomSwiper>
    </div>
  );
};

export default BestSellerProductsSection;
