"use client"
import type { FC } from "react"

import { useProductCategories } from "medusa-react"
import { Navigation } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import CategoryCard from "../common/category-card"

interface CategoriesProps {}

const Categories: FC<CategoriesProps> = () => {
  const { product_categories } = useProductCategories()
  return (
    <div className='container flex flex-col lg:flex-row justify-between'>
      <div>
        <p className='text-xl font-bold'>Featured Categories</p>
        <p className='text-sm'>Shop what&apos;s popular now.</p>
      </div>
      <div className='max-w-4xl w-full'>
        <Swiper
          slidesPerView={3}
          breakpoints={{
            480: {
              slidesPerView: 4.5,
            },
            680: {
              slidesPerView: 6.1,
            },
            1024: {
              slidesPerView: 8,
            },
          }}
          modules={[Navigation]}
          navigation
        >
          {product_categories?.map((category) => {
            return (
              <SwiperSlide key={category.id}>
                <CategoryCard category={category} />
              </SwiperSlide>
            )
          })}
        </Swiper>
      </div>
    </div>
  )
}

export default Categories
