"use client";

import { useState, type FC } from "react";
import { default as DSwiper } from "swiper";
import { Controller, Navigation } from "swiper/modules";
import CustomSwiper from "@/modules/common/components/custom-swiper"; // Import your CustomSwiper
import useFrequentlyBoughtTogether from "../queries/use-frequently-bought-together";
import HorizontalSearchCard from "@/modules/search/components/vertical-search-card";
import ProductHorizontalCard from "@/modules/common/components/product-horizontal-card/product-card";
import { buttonColors } from "@/components/data/bg-color";

interface SimilarProductsProps {
  productId: string;
}

const SimilarProducts: FC<SimilarProductsProps> = ({ productId }) => {
  const [trendingPicksSwiper, setSimilarProductsSwiper] =
    useState<DSwiper | null>(null);
  const [swiper, setSwiper] = useState<DSwiper | null>(null);

  const { data, isLoading } = useFrequentlyBoughtTogether(productId, 4);
  const products = data?.data?.data || [];

  return (
    <div className="container " id="bought-together">
      {isLoading ? (
        <div className="mt-5 h-6 w-64 bg-gray-200 rounded animate-pulse" />
      ) : (
        products &&
        products.length > 0 && (
          <h2 className="text-xl font-bold mt-5">Frequently Bought Together</h2>
        )
      )}

      <CustomSwiper
        swiperSlideProps={{
          className: "h-auto w-[300px] min-w-[300px] max-w-[300px] py-2",
        }}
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
          ? Array.from({ length: 4 }).map((_, index) => (
              <div
                key={`shimmer-${index}`}
                className="border rounded-lg w-full max-w-[340px] bg-white animate-pulse"
              >
                <div className="flex p-3">
                  <div className="w-28 h-28 bg-gray-200 rounded-md" />
                  <div className="flex flex-col justify-between ml-3 flex-grow">
                    <div className="space-y-2">
                      <div className="h-4 bg-gray-200 rounded w-3/4" />
                      <div className="h-3 bg-gray-200 rounded w-1/2" />
                      <div className="flex gap-2">
                        <div className="h-4 w-12 bg-gray-200 rounded" />
                        <div className="h-4 w-12 bg-gray-200 rounded" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="h-9 bg-gray-200 rounded-b" />
              </div>
            ))
          : products.map((product: any, index: number) => {
              const bgColor = buttonColors[index % buttonColors.length];
              return (
                <div
                  key={product.id}
                  className="h-auto w-[300px] min-w-[300px] max-w-[300px]  py-2"
                >
                  <ProductHorizontalCard product={product} bgColor={bgColor} />
                </div>
              );
            })}
      </CustomSwiper>
    </div>
  );
};

export default SimilarProducts;
