"use client";

import CustomSwiper from "@/modules/common/components/custom-swiper";
import Skeleton from "@/modules/common/components/dynamic-skeleton/skeleton";
import SearchCard from "@/modules/search/components/search-card";
import { default as DSwiper } from "swiper";
import { SwiperSlide } from "swiper/react";
import { useState } from "react";
import { useDynamicProductListing } from "@/modules/search/queries/use-dynamic-product-listing";
import SearchCardLoader from "@/modules/search/components/search-card-loader";

interface WhatsNewOnSocialSectionProps {
  slug: string;
  showTitle?: boolean;
  containerClassName?: string;
}

export default function ProductCardDesign({
  slug,
  showTitle = true,
  containerClassName = "",
}: WhatsNewOnSocialSectionProps) {
  const [swiper, setSwiper] = useState<DSwiper | null>(null);

  const { data, isLoading } = useDynamicProductListing(slug);

  // Correct data access
  const products = data?.data?.data?.products;
  const listingTitle = data?.data?.data?.listing?.title;

  if (isLoading) {
    return (
      <div className="flex justify-center py-10">
        <SearchCardLoader/>
      </div>
    );
  }

  if (!products || products.length === 0) return null;

  return (
    <div className={`relative ${containerClassName}`}>
      {showTitle && (
        <h2 className="text-2xl font-semibold mb-6">
          {listingTitle || "What’s New on Social"}
        </h2>
      )}

      <CustomSwiper
        swiperSlideProps={{ className: "!flex-shrink-0 mb-8 mt-5" }}
        swiperOptions={{
          spaceBetween: 50,
          controller: { control: swiper },
          onSwiper: (s) => setSwiper(s as DSwiper),
          breakpoints: {
            1280: { slidesPerView: 4 },
            1024: { slidesPerView: 3 },
            768: { slidesPerView: 2 },
            0: { slidesPerView: 1 },
          },
        }}
      >
        {products.map((item) => (
          <SwiperSlide key={item.id}>
            {/*Change item → product or data depending on SearchCardProps */}
            <SearchCard product={item} />
          </SwiperSlide>
        ))}
      </CustomSwiper>
    </div>
  );
}
