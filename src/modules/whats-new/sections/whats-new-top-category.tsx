"use client"
import CustomSwiper from "@/modules/common/components/custom-swiper"
import SectionHeading from "@/modules/landing/components/section-heading"
import SwiperCategoryCard from "@/modules/landing/components/swiper-category-card"
import { shopByCategories } from "@/modules/landing/data/shop-by-category"
import Link from "next/link"
import { FC, useState } from "react"
import { LuChevronRight } from "react-icons/lu"
import { default as DSwiper } from "swiper"
import { useDynamicLink } from "@/modules/dynamic-link/queries/use-dynamic-link"
import SwiperSkinCareCard from "../components/swiper-skincare-Icon-card"

interface TopCategorySectionProps {}

const TopCategorySection: FC<TopCategorySectionProps> = () => {
  const [swiper, setSwiper] = useState<DSwiper | null>(null)
  const { data } = useDynamicLink({
    slug: "web-whats-new-top-categories",
  });
  return (
    <div className='container'>
      <div className='flex items-center  justify-between'>
        <SectionHeading title='Top Category' />
        {/* <Link
          href='/categories'
          className='flex items-center gap-2 font-medium'
        >
          View all <LuChevronRight />
        </Link> */}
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
        {data?.data?.links?.map((category, index) => (
          <SwiperSkinCareCard
            key={index}
            image={category.image || ""}
            name={category.text || ""}
            url={category.url || ""}
            desc={category.metadata?.des || ""}
          />
        ))}
      </CustomSwiper>
    </div>
  )
}

export default TopCategorySection
