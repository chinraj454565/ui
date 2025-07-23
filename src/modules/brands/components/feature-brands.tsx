"use client"

import { FC, useState } from "react"
import { default as DSwiper } from "swiper"
import CustomSwiper from "@/modules/common/components/custom-swiper"
import SectionHeading from "@/modules/landing/components/section-heading"
import SwiperBrandCard from "../sections/swiper-brand-card"

import { useBrands } from "../queries/use-brands"
import { SwiperSlide } from "swiper/react"

interface FeaturedBrandsSectionProps {}
const BrandsSwiperShimmer = () => (
  <SwiperSlide>
    <div className='w-[360px] h-[400px] bg-gray-100 animate-pulse' />
  </SwiperSlide>
)

const FeaturedBrandsSection: FC<FeaturedBrandsSectionProps> = () => {
  const { data: brands, isLoading } = useBrands({
    limit: 10,
    page: 2,
  })
  const [swiper, setSwiper] = useState<DSwiper | null>(null)
  if (!brands) return null

  return (
    <div className='container'>
      <div className='flex items-center justify-between'>
        <SectionHeading title='Featured Brands' />
      </div>

      <CustomSwiper
        swiperSlideProps={{ className: "w-[360px] h-[400px] my-4" }}
        swiperOptions={{
          controller: { control: swiper },
          onSwiper: (swiperInstance) => setSwiper(swiperInstance as DSwiper),
        }}
      >
        {isLoading
          ? Array.from({ length: 4 }).map((_, index) => (
              <BrandsSwiperShimmer key={index} />
            ))
          : brands?.map((brand, index) => (
              <SwiperBrandCard
                key={index}
                image={brand?.image || ""}
                name={brand?.title || ""}
                url={brand?.handle || ""}
                description={brand?.description || ""}
              />
            ))}
      </CustomSwiper>
    </div>
  )
}

export default FeaturedBrandsSection
