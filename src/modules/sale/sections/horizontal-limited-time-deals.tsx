"use client"
import CustomSwiper from "@/modules/common/components/custom-swiper"
import ProductHorizontalCard from "@/modules/common/components/product-horizontal-card/product-card"
import ProductHorizontalCardLoader from "@/modules/common/components/product-horizontal-card/product-card-loader"
import SectionHeading from "@/modules/landing/components/section-heading"
import { useProducts } from "@/modules/product/queries/use-products"
import Link from "next/link"
import { FC, useState } from "react"
import { LuChevronRight } from "react-icons/lu"
import { default as DSwiper } from "swiper"

interface LimitedTimeDeals2SectionProps {
  disabled?: "enable" | "disable"
}

const LimitedTimeDeals2Section: FC<LimitedTimeDeals2SectionProps> = ({
  disabled = "enable",
}) => {
  const [swiper, setSwiper] = useState<DSwiper | null>(null)
  const [swiper2, setSwiper2] = useState<DSwiper | null>(null)
  const { products, isLoading } = useProducts({
    limit: 10,
    sort: "ordersCount:desc",
    page: 1,
  })
  const { products: products2, isLoading: isLoading2 } = useProducts({
    limit: 10,
    sort: "ordersCount:desc",
    page: 2,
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
    <div className='container  mt-2'>
      <div className='flex items-center  justify-between'>
        <SectionHeading title='Best Value Bundles' />
      </div>

      <CustomSwiper
        swiperSlideProps={{ className: "w-[340px] my-2" }}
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
            : products2?.map((product, index) => (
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

export default LimitedTimeDeals2Section
