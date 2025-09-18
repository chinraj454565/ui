"use client";
import { getAsset } from "@/libs/util";
import { useBrands } from "@/modules/brands/queries/use-brands";
import CustomSwiper from "@/modules/common/components/custom-swiper";
import ProductCard from "@/modules/common/components/product-card/product-card";
import ProductCardLoader from "@/modules/common/components/product-card/product-card-loader";
import { useProducts } from "@/modules/product/queries/use-products";
import { useSearchProducts } from "@/modules/search/queries/use-search";
import { IProduct } from "@/modules/types/product";
import { Avatar } from "@mantine/core";
import Link from "next/link";
import { FC, useState } from "react";
import { default as DSwiper } from "swiper";

interface OffersSectionProps {}

const OffersSection: FC<OffersSectionProps> = () => {
  const { data: products, isLoading } = useSearchProducts({
    limit: "10",
    page: "1",
    tag: "hot-deals",
  });

  const { data: brands } = useBrands({
    limit: 3,
    page: 1,
  });

  const [swiper, setSwiper] = useState<DSwiper | null>(null);

  return (
    <div className="container py-4 mb-2 md:mb-8 lg:mb-10">
      <div className="bg-primaryLight rounded-lg">
        <div className="flex flex-col md:flex-row h-auto md:h-[410px]">
          {/* Left Panel */}
          <div className="w-full md:w-[140px] rounded-tl-xl text-white">
            <h2 className="bg-primary text-center rounded-tl-xl text-lg py-1.5 font-bold">
              Offers
            </h2>
            <div className="relative h-full">
              <p className="text-4xl p-3 font-semibold text-left text-black block md:hidden">
                Deals of the Week
              </p>
              <p className="text-4xl p-3 font-semibold text-left text-black hidden md:block">
                Deals
                <br /> of <br /> the <br /> week
              </p>
              <div className="p-3 mt-3 md:absolute md:bottom-10">
                <p className="font-medium text-sm text-left text-black">
                  Brands spotlight of the week
                </p>
                <Avatar.Group>
                  {brands?.map((brand) => (
                    <Link
                      href={`/brands/${brand.handle}`}
                      key={brand.id}
                      aria-label={`View ${brand.title} products`}
                    >
                      <Avatar
                        key={brand.id}
                        src={getAsset(brand.image || "")}
                        alt={brand.title}
                        className="rounded-full w-14 h-14 sm:w-10 sm:h-10 mt-1"
                      />
                    </Link>
                  ))}
                </Avatar.Group>
              </div>
            </div>
          </div>

          {/* Right Panel - Swiper */}
          <div className="flex-1 w-full bg-white md:h-[410px] py-3 relative">
            <CustomSwiper
              className="px-3 md:absolute md:-top-[30px] md:left-0 md:right-0"
              swiperSlideProps={{
                className: "w-[245px]",
              }}
              id="offers"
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
                ? Array.from({ length: 10 }).map((_, index) => (
                    <ProductCardLoader key={index} />
                  ))
                : products?.pages[0].data?.data?.products.map(
                    (product: IProduct) => (
                      <ProductCard key={product.id} product={product} />
                    )
                  ) || []}
            </CustomSwiper>
          </div>

          {/* Right side spacing - hidden on mobile */}
          <div className="hidden md:block w-[70px]"></div>
        </div>
      </div>
    </div>
  );
};

export default OffersSection;
