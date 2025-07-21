"use client"
import CustomSwiper from "@/modules/common/components/custom-swiper"
import ProductHorizontalCardWithReview from "@/modules/common/components/product-horizontal-card-with-review/product-card"
import ProductHorizontalCardLoader from "@/modules/common/components/product-horizontal-card/product-card-loader"
import { useProducts } from "@/modules/product/queries/use-products"
import { FC, useState } from "react"
import { default as DSwiper } from "swiper"
import SectionHeading from "../components/section-heading"

interface BestReviewedProductProps {}

const BestReviewedProduct: FC<BestReviewedProductProps> = () => {
  const [swiper, setSwiper] = useState<DSwiper | null>(null)
  const { products, isLoading } = useProducts({
    limit: 10,
    sort: "reviewsCount:desc",
    page: 1,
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
    <div className='container mt-10'>
      <SectionHeading title='Best Reviewed Products' />
      <CustomSwiper
        swiperSlideProps={{ className: "w-[295px] md:[340px] mt-6 " }}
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
          : products?.map((product, index) => (
              <ProductHorizontalCardWithReview
                key={index}
                product={product}
                bgColor={bgColors[index % bgColors.length]}
              />
            )) ?? []}
      </CustomSwiper>
    </div>
  )
}

export default BestReviewedProduct
