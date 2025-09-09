"use client"
import CustomSwiper from "@/modules/common/components/custom-swiper"
import SectionHeading from "@/modules/landing/components/section-heading"
import SwiperCategoryCard from "@/modules/landing/components/swiper-category-card"
import { FC, useState } from "react"
import { default as DSwiper } from "swiper"
import { useParentCategory } from "../queries/use-parent-categories"

interface TopCategorySectionProps { }

const TopCategorySection: FC<TopCategorySectionProps> = () => {
  const [swiper, setSwiper] = useState<DSwiper | null>(null)
  const page = 1
  const limit = 10
  const params = { page, limit }

  const { data:categories, isLoading } = useParentCategory(params)

  console.log("Top Categories: ", categories)

  const shimmerCards = Array.from({ length: limit }, (_, i) => (
    <div
      key={i}
      className="w-[220px] h-[260px] bg-white shadow-faint rounded-lg overflow-hidden animate-pulse"
    >
      <div className="w-full h-[220px] bg-gray-200" />
      <div className="h-6 mt-3 mx-6 rounded bg-gray-200" />
    </div>
  ))

  return (
    <div className="container">
      <div className="flex items-center justify-between">
        <SectionHeading title="Top Categories" />
      </div>

      <CustomSwiper
        swiperSlideProps={{ className: "w-[240px] mb-8 mt-4" }}
        swiperOptions={{
          controller: { control: swiper },
          onSwiper: (swiper) => setSwiper(swiper as DSwiper),
        }}
      >
        {(!categories ? shimmerCards : (Array.isArray(categories) ? categories : [categories])).map((category: any) => (
          <SwiperCategoryCard
            key={category.id}
            image={category.image ?? ""}
            name={category.name ?? ""}
            url={`product-category/${category.handle ?? ""}`}
          />
        ))}

      </CustomSwiper>
    </div>
  )
}

export default TopCategorySection
