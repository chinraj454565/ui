"use client";
import CustomSwiper from "@/modules/common/components/custom-swiper";
import ProductHorizontalCard from "@/modules/common/components/product-horizontal-card/product-card";
import ProductHorizontalCardLoader from "@/modules/common/components/product-horizontal-card/product-card-loader";
import { useSearchProducts } from "@/modules/search/queries/use-search";
import { FC, useMemo, useState } from "react";
import { default as DSwiper } from "swiper";
import BadgeCustom from "../components/badge-custom";
import SectionHeading from "../components/section-heading";
import { IProduct } from "@/modules/types/product";
import { ISearchProductsParams } from "@/modules/types/search";

interface BestSellerProductsSectionProps {
  disabled?: "enable" | "disable";
}

interface BestSellerProductsTab {
  label: string;
  key: string;
  params: ISearchProductsParams;
}

const BestSellerProductsSection: FC<BestSellerProductsSectionProps> = ({
  disabled = "enable",
}) => {
  const [swiper, setSwiper] = useState<DSwiper | null>(null);
  const [activeKey, setActiveKey] = useState("toners");

  const tabs: BestSellerProductsTab[] = useMemo(
    () => [
      {
        label: "Oil Cleansers & Balms",
        key: "oil-cleansers-balms",
        params: { categories: "double-cleanse" },
      },
      {
        label: "Face Wash",
        key: "face-wash",
        params: { categories: "double-cleanse" },
      },
      { label: "Toners", key: "toners", params: { q: "toner" } },
      { label: "Essences", key: "essences", params: { q: "essences" } },
      { label: "Mist", key: "mist", params: { q: "mist" } },
      {
        label: "Serums & Ampoules",
        key: "serums-ampoules",
        params: { q: "serums" },
      },
      {
        label: "Spot Treatments",
        key: "spot-treatments",
        params: { q: "Spot Treatment" },
      },
      {
        label: "Sunscreens",
        key: "sunscreens",
        params: { categories: "sunscreen" },
      },
      {
        label: "Moisturizers",
        key: "moisturizers",
        params: { categories: "moisturizer" },
      },
      {
        label: "Eye Cream",
        key: "eye-cream",
        params: { q: "Eye Cream" },
      },
      {
        label: "Sheet Mask",
        key: "sheet-mask",
        params: { q: "mask" },
      },
      {
        label: "Wash Off Masks",
        key: "wash-off-masks",
        params: { q: "wash off" },
      },
      {
        label: "Makeup & Tools",
        key: "makeup-tools",
        params: { q: "makeup tool" },
      },
      {
        label: "Exfoliators",
        key: "exfoliators",
        params: { categories: "exfoliator" },
      },
      {
        label: "Sunscreen",
        key: "sunscreen",
        params: { categories: "sunscreen" },
      },
      { label: "All", key: "all", params: {} },
    ],
    []
  );

  const currentTab = tabs.find((t) => t.key === activeKey) || tabs[2];

  const searchParams = useMemo(() => {
    return {
      ...currentTab.params,
      sortBy: "best-selling" as const,
      limit: "10",
      inStock: "true",
    };
  }, [currentTab]);

  const { data, isLoading } = useSearchProducts(searchParams);
  const products: IProduct[] = useMemo(() => {
    const pages = data?.pages || [];
    if (!pages.length) return [];
    return pages.flatMap((p: any) => p?.data?.data?.products || []);
  }, [data]);

  const bgColors = [
    "#FDF4DD",
    "#FFF2F2",
    "#FBEBE0",
    "#FFD4DA",
    "#E2F2FF",
    "#F4FFCE",
    "#DDFFFB",
  ];
  return (
    <div className="container mt-4 sm:mt-8 mb-0 sm:mb-6">
      <div className="flex items-center  justify-between">
        <SectionHeading title="K-Beauty Bestsellers" />
      </div>
      <div className="mt-4 flex flex-nowrap gap-3 overflow-x-auto pb-2">
        {tabs.map(({ label, key }) => (
          <BadgeCustom
            key={key}
            label={label}
            isActive={activeKey === key}
            onClick={() => setActiveKey(key)}
          />
        ))}
      </div>

      <CustomSwiper
        swiperSlideProps={{ className: "w-[340px] my-1 md:my-2 " }}
        swiperOptions={{
          controller: {
            control: swiper,
          },
          spaceBetween: 20,
          onSwiper: (swiper) => {
            setSwiper(swiper as DSwiper);
          },
        }}
      >
        {isLoading
          ? Array.from({ length: 10 }).map((_, index) => (
              <ProductHorizontalCardLoader key={index} />
            ))
          : products?.map((product: IProduct, index: number) => (
              <ProductHorizontalCard
                key={index}
                product={product}
                bgColor={bgColors[index % bgColors.length]}
              />
            )) ?? []}
      </CustomSwiper>
      {/* {disabled !== "disable" && (
        <CustomSwiper
          swiperSlideProps={{ className: "w-[340px]" }}
          swiperOptions={{
            controller: {
              control: swiper2,
            },
            spaceBetween: 20,
            onSwiper: (swiper) => {
              setSwiper2(swiper as DSwiper)
            },
          }}
        >
          {isLoading2
            ? Array.from({ length: 10 }).map((_, index) => (
                <ProductHorizontalCardLoader key={index} />
              ))
            : products2?.map((product: IProduct, index: number) => (
                <ProductHorizontalCard
                  key={index}
                  product={product}
                  bgColor={bgColors[index % bgColors.length]}
                />
              )) ?? []} */}
      {/* </CustomSwiper> */}
      {/* )} */}
    </div>
  );
};

export default BestSellerProductsSection;
