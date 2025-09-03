"use client"
import CustomSwiper from "@/modules/common/components/custom-swiper"
import ProductHorizontalCardWithReview from "@/modules/common/components/product-horizontal-card-with-review/product-card"
import ProductHorizontalCardLoader from "@/modules/common/components/product-horizontal-card/product-card-loader"
import { useProducts } from "@/modules/product/queries/use-products"
import { FC, useState } from "react"
import { default as DSwiper } from "swiper"
import SectionHeading from "../components/section-heading"
import { buttonColors } from "@/components/data/bg-color"

interface BestReviewedProductProps {}

const BestReviewedProduct: FC<BestReviewedProductProps> = () => {
  const [swiper, setSwiper] = useState<DSwiper | null>(null)
  const { products, isLoading } = useProducts({
    limit: 10,
    sort: "reviewsCount:desc",
    page: 1,
  })

  return (
    <div className='container mt-10'>
      <SectionHeading title='Top Customer Reviews' />
      <CustomSwiper
        swiperSlideProps={{
          className: "w-[295px] md:w-[340px] mt-0 sm:mt-6 pr-1 ",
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
          : products?.map((product, index) => (
              <ProductHorizontalCardWithReview
                key={index}
                product={product}
                bgColor={buttonColors[index % buttonColors.length]}
              />
            )) ?? []}
      </CustomSwiper>
    </div>
  )
}

export default BestReviewedProduct
