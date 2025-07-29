"use client"
import CustomSwiper from "@/modules/common/components/custom-swiper"
import ProductHorizontalCard from "@/modules/common/components/product-horizontal-card/product-card"
import ProductHorizontalCardLoader from "@/modules/common/components/product-horizontal-card/product-card-loader"
import SectionHeading from "@/modules/landing/components/section-heading"
import { useProducts } from "@/modules/product/queries/use-products"
import { IProduct } from "@/modules/types/product"
import Link from "next/link"
import { FC, useState } from "react"
import { LuChevronRight } from "react-icons/lu"
import { default as DSwiper } from "swiper"

interface MoreYouSaveSectionProps {}

const MoreYouSaveSection: FC<MoreYouSaveSectionProps> = () => {
  const [swiper, setSwiper] = useState<DSwiper | null>(null)

  const { products, isLoading } = useProducts({
    limit: 10,
    page: 1,
    search: "?tag=Offers",
    sort: "relevance",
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
    <div className='my-8 sm:max-w-xl md:max-w-3xl lg:max-w-2xl xl:max-w-4xl'>
      <SectionHeading title='The More You Spend, the More You Save' />
      <div className=''>
        <CustomSwiper
          swiperSlideProps={{
            className: "w-[280px] sm:w-[300px] md:w-[340px] my-6",
          }}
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
      </div>
    </div>
  )
}

export default MoreYouSaveSection
