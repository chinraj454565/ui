"use client"
import CustomSwiper from "@/modules/common/components/custom-swiper"
import ProductHorizontalCard from "@/modules/common/components/product-horizontal-card/product-card"
import ProductHorizontalCardLoader from "@/modules/common/components/product-horizontal-card/product-card-loader"
import { useProducts } from "@/modules/product/queries/use-products"
import { FC, useState } from "react"
import { default as DSwiper } from "swiper"
import BadgeCustom from "../components/badge-custom"
import SectionHeading from "../components/section-heading"
import { IProduct } from "@/modules/types/product"

interface BestSellerProductsSectionProps {
  disabled?: "enable" | "disable"
}

const BestSellerProductsSection: FC<BestSellerProductsSectionProps> = ({
  disabled = "enable",
}) => {
  const [swiper, setSwiper] = useState<DSwiper | null>(null)
  const [swiper2, setSwiper2] = useState<DSwiper | null>(null)
  const [searchTerm, setSearchTerm] = useState("toner")
  const { products, isLoading } = useProducts({
    limit: 10,
    sort: "ordersCount:desc",
    page: 1,
    search: searchTerm,
    searchFields: "title,description",
  })
  const { products: products2, isLoading: isLoading2 } = useProducts({
    limit: 10,
    sort: "ordersCount:asc",
    page: 2,
    search: searchTerm,
  })

  const bgColors = [
    "#FDF4DD",
    "#FFF2F2",
    "#FBEBE0",
    "#FFD4DA",
    "#E2F2FF",
    "#F4FFCE",
    "#DDFFFB",
  ]
  return (
    <div className='container mt-4 sm:mt-8 mb-0 sm:mb-6'>
      <div className='flex items-center  justify-between'>
        <SectionHeading title='K-Beauty Bestsellers' />
      </div>
      <div className='mt-4 flex flex-nowrap gap-3 overflow-x-auto pb-2'>
        {[
          { label: "Oil Cleansers & Balms", value: "oil-cleansers-balms" },
          { label: "Face Wash", value: "face-wash" },
          { label: "Toners", value: "toners" },
          { label: "Essences", value: "essences" },
          { label: "Mist", value: "mist" },
          { label: "Serums & Ampoules", value: "serums-ampoules" },
          { label: "Spot Treatments", value: "spot-treatments" },
          { label: "Sunscreens", value: "sunscreens" },
          { label: "Moisturizers", value: "moisturizers" },
          { label: "Eye Cream", value: "eye-cream" },
          { label: "Sheet Mask", value: "sheet-mask" },
          { label: "Wash Off Masks", value: "wash-off-masks" },
          { label: "Makeup & Tools", value: "makeup-tools" },
          { label: "Exfoliators", value: "exfoliators" },
          { label: "Sunscreen", value: "sunscreen" },
          { label: "All", value: "all" },
        ].map(({ label, value }) => (
          <BadgeCustom
            key={value}
            label={label}
            isActive={searchTerm === value}
            onClick={() => setSearchTerm(value)}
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
            setSwiper(swiper as DSwiper)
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
      {disabled !== "disable" && (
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
              )) ?? []}
        </CustomSwiper>
      )}
    </div>
  )
}

export default BestSellerProductsSection
