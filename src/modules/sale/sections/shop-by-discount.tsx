"use client";

import { buttonColors } from "@/components/data/bg-color";
import CustomSwiper from "@/modules/common/components/custom-swiper";
import ProductCard from "@/modules/common/components/product-card/product-card";
import ProductCardLoader from "@/modules/common/components/product-card/product-card-loader";
import BadgeCustom from "@/modules/landing/components/badge-custom";
import SectionHeading from "@/modules/landing/components/section-heading";
import { useDynamicProductGroups } from "@/modules/search/queries/use-dynamic-product-group";
import { useDynamicProductListing } from "@/modules/search/queries/use-dynamic-product-listing";
import { FC, useEffect, useRef, useState } from "react";
import { default as DSwiper } from "swiper";

const GROUP_SLUG = "web-sale-shop-by-discount";
const LOADER_KEYS = Array.from(
  { length: 8 },
  (_, index) => `shop-by-discount-loader-${index + 1}`
);

const ShopByDiscountSection: FC = () => {
  const swiperRef = useRef<DSwiper | null>(null);
  const [preferredListingSlug, setPreferredListingSlug] = useState<
    string | null
  >(null);

  const { data: listings = [], isLoading: groupLoading } =
    useDynamicProductGroups(GROUP_SLUG);

  const selectedListingSlug =
    preferredListingSlug &&
    listings.some((listing) => listing.slug === preferredListingSlug)
      ? preferredListingSlug
      : listings[0]?.slug;

  const { data: listingProducts, isLoading: listingLoading } =
    useDynamicProductListing(selectedListingSlug);

  const products = listingProducts?.data?.data?.products ?? [];
  const isLoading = groupLoading || (!!selectedListingSlug && listingLoading);

  useEffect(() => {
    const swiper = swiperRef.current;
    if (!swiper) {
      return;
    }

    swiper.update();
    swiper.slideTo(0, 0);
  }, [selectedListingSlug, products.length]);

  if (!groupLoading && listings.length === 0) {
    return null;
  }

  return (
    <div className="container pb-4 mb-14">
      <SectionHeading title="Shop By Discount" />

      <div className="mt-4 flex gap-2 overflow-x-auto">
        {listings.map((listing) => (
          <BadgeCustom
            key={listing.slug}
            label={listing.title}
            isActive={selectedListingSlug === listing.slug}
            onClick={() => setPreferredListingSlug(listing.slug)}
          />
        ))}
      </div>

      <div className="mt-6">
        <CustomSwiper
          key={selectedListingSlug ?? "shop-by-discount-loading"}
          id={
            selectedListingSlug
              ? `shop-by-discount-${selectedListingSlug}`
              : "shop-by-discount-loading"
          }
          swiperOptions={{
            spaceBetween: 12,
            observer: true,
            observeParents: true,
            onSwiper: (instance) => {
              swiperRef.current = instance as DSwiper;
            },
          }}
          swiperSlideProps={{
            className: "w-[245px] py-2 px-1 !mr-3",
          }}
        >
          {isLoading
            ? LOADER_KEYS.map((loaderKey) => (
                <ProductCardLoader key={loaderKey} />
              ))
            : products.map((product, index) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  bgColor={buttonColors[index % buttonColors.length]}
                  heightClass="h-[200px]"
                />
              ))}
        </CustomSwiper>
      </div>
    </div>
  );
};

export default ShopByDiscountSection;
