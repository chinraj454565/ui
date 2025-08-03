"use client"
import { buttonColors } from "@/components/data/bg-color"
import CustomSwiper from "@/modules/common/components/custom-swiper"
import ProductHorizontalCard from "@/modules/common/components/product-horizontal-card/product-card"
import ProductHorizontalCardLoader from "@/modules/common/components/product-horizontal-card/product-card-loader"
import SectionHeading from "@/modules/landing/components/section-heading"
import { useProducts } from "@/modules/product/queries/use-products"
import { IProduct } from "@/modules/types/product"
import Link from "next/link"
import { FC, useState } from "react"

interface MoreYouSaveSectionProps {}

const MoreYouSaveSection: FC<MoreYouSaveSectionProps> = () => {
  const { products, isLoading } = useProducts({
    limit: 10,
    page: 1,
    search: "?tag=Offers",
    sort: "relevance",
  })

  return (
    <div className='my-8 '>
      <SectionHeading title='The More You Spend, the More You Save ' />
      <div className=''>
        <CustomSwiper
          swiperSlideProps={{
            className: "w-[280px] sm:w-[300px] md:w-[340px] my-4",
          }}
          swiperOptions={{
            spaceBetween: 20,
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
                  bgColor={buttonColors[index % buttonColors.length]}
                />
              )) ?? []}
        </CustomSwiper>
      </div>
    </div>
  )
}

export default MoreYouSaveSection
