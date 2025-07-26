"use client"
import CustomSwiper from "@/modules/common/components/custom-swiper"
import ProductHorizontalCard from "@/modules/common/components/product-horizontal-card/product-card"
import ProductHorizontalCardLoader from "@/modules/common/components/product-horizontal-card/product-card-loader"
import { useProducts } from "@/modules/product/queries/use-products"
import Link from "next/link"
import { FC, useState } from "react"
import { LuChevronRight } from "react-icons/lu"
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
  const [searchTerm, setSearchTerm] = useState("acne")
  const { products, isLoading } = useProducts({
    limit: 10,
    sort: "ordersCount:desc",
    page: 1,
    search: searchTerm,
    searchFields: "title,description",
  })
  const { products: products2, isLoading: isLoading2 } = useProducts({
    limit: 10,
    sort: "ordersCount:desc",
    page: 2,
    search: searchTerm,
    searchFields: "title,description",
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
    <div className='container my-8'>
      <div className='flex items-center  justify-between'>
        <SectionHeading title='Our Best seller products' />
        <Link href='/search' className='flex items-center gap-2 font-medium'>
          View all <LuChevronRight />
        </Link>
      </div>
      <div className='mt-4 flex flex-nowrap gap-2 overflow-x-auto'>
        <BadgeCustom
          label='Ance prone skin'
          isActive={searchTerm === "acne"}
          onClick={() => setSearchTerm("acne")}
        />
        <BadgeCustom
          label='Anti ageing'
          isActive={searchTerm === "aging"}
          onClick={() => setSearchTerm("aging")}
        />
        <BadgeCustom
          label='Oily skin'
          isActive={searchTerm === "oily"}
          onClick={() => setSearchTerm("oily")}
        />
        <BadgeCustom
          label='Pigmentation'
          isActive={searchTerm === "pigmentation"}
          onClick={() => setSearchTerm("pigmentation")}
        />
        <BadgeCustom
          label='Redness'
          isActive={searchTerm === "redness"}
          onClick={() => setSearchTerm("redness")}
        />
      </div>
      <CustomSwiper
        swiperSlideProps={{ className: "w-[340px] my-6" }}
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
