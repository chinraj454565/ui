"use client"
import CustomSwiper from "@/modules/common/components/custom-swiper"
import { FC, useState } from "react"
import { default as DSwiper } from "swiper"
import SectionHeading from "../components/section-heading"
import SwiperCategoryCard from "../components/swiper-category-card"
import { shopByCategories } from "../data/shop-by-category"
import Link from "next/link"
import { LuChevronRight } from "react-icons/lu"

interface ShopByCategorySectionProps {}

const ShopByCategorySection: FC<ShopByCategorySectionProps> = () => {
  const [swiper, setSwiper] = useState<DSwiper | null>(null)
  return (
    <div className='container mb-0 sm:mb-5'>
      <div className='flex items-center  justify-between'>
        <SectionHeading title='Shop By Category' />
        <Link
          href='/categories'
          className='flex items-center gap-2 font-medium'
        >
          View all <LuChevronRight />
        </Link>
      </div>
      <CustomSwiper
        swiperSlideProps={{ className: "w-[240px] mb-8 mt-4" }}
        swiperOptions={{
          controller: {
            control: swiper,
          },
          onSwiper: (swiper) => {
            setSwiper(swiper as DSwiper)
          },
        }}
      >
        {shopByCategories.map((category, index) => (
          <SwiperCategoryCard
            key={index}
            image={category.image || ""}
            name={category.name || ""}
            url={
              index === 4
                ? "/product-tag/travel-kits-minis"
                : category.url || ""
            }
          />
        ))}
      </CustomSwiper>
    </div>
  )
}

export default ShopByCategorySection
