"use client"
import CustomSwiper from "@/modules/common/components/custom-swiper"
import ProductHorizontalCard from "@/modules/common/components/product-horizontal-card/product-card"
import ProductHorizontalCardLoader from "@/modules/common/components/product-horizontal-card/product-card-loader"
import SectionHeading from "@/modules/landing/components/section-heading"
import { useProducts } from "@/modules/product/queries/use-products"
import { useSearchProducts } from "@/modules/search/queries/use-search"
import { IProduct } from "@/modules/types/product"
import Link from "next/link"
import { FC, useState } from "react"
import { LuChevronRight } from "react-icons/lu"
import { default as DSwiper } from "swiper"

interface TrendingOffersSectionProps {}

const TrendingOffersSection: FC<TrendingOffersSectionProps> = () => {
  const [swiper, setSwiper] = useState<DSwiper | null>(null)

  const { data: products, isLoading } = useSearchProducts({
    limit: "10",
    page: "1",
    tag: "trending-now",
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
        <SectionHeading title='Trending Offers' />
        {/* <Link href='/search' className='flex items-center gap-2 font-medium'>
          View all <LuChevronRight />
        </Link> */}
      </div>

      <CustomSwiper
        swiperSlideProps={{ className: "w-[340px] mt-2 mb-4" }}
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
                : products?.pages[0].data?.data?.products.map((product:IProduct,index:number) => (
              <ProductHorizontalCard
                key={index}
                product={product}
                bgColor={bgColors[index % bgColors.length]}
              />
            )) ?? []}
      </CustomSwiper>
    </div>
  )
}

export default TrendingOffersSection
