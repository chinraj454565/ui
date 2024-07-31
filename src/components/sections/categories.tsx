"use client"
import type { FC } from "react"

import { useProductCategories } from "medusa-react"
import { Navigation } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import SmallCard from "../common/small-card"

const categories = [
  {
    image:
      "https://www.sephora.com/contentimages/homepage/031524/tools@3x.png?imwidth=53",
    title: "Makeup & tools",
  },
  {
    title: "Serums",
    image:
      "https://www.sephora.com/contentimages/homepage/060222/Homepage/RWD/CategoryTiles/homepage_featured_category_tile_skincare_cleanser_moisturizer_us_ca_rwd_slice.jpg?imwidth=53",
  },
  {
    title: "Hair Styling & Treatments",
    image:
      "https://www.sephora.com/contentimages/homepage/091322/Homepage/RWD/hair%20dryer.JPG?imwidth=53",
  },
  {
    title: "For your skin type",
    image:
      "https://www.sephora.com/contentimages/homepage/060222/Homepage/RWD/CategoryTiles/homepage_featured_category_tile_fragrance_bottle_us_ca_rwd_slice.jpg?imwidth=53",
  },
  {
    title: "Minis",
    image:
      "https://www.sephora.com/contentimages/homepage/060222/Homepage/RWD/CategoryTiles/homepage_featured_category_tile_minis_us_ca_rwd_slice.png?imwidth=53",
  },
  {
    title: "BeautyBarn Collection",
    image:
      "https://www.sephora.com/contentimages/homepage/060222/Homepage/RWD/CategoryTiles/homepage_featured_category_tile_sephoracollection_SC_us_ca_rwd_slice.jpg?imwidth=53",
  },
  {
    title: "Trending on Social",
    image:
      "https://www.sephora.com/contentimages/homepage/010124/star%20trending.JPG?imwidth=53",
  },
  {
    title: "Sale",
    image:
      "https://www.sephora.com/contentimages/categorybanners/RWD/icons/sale%2032@3x.jpg?imwidth=53",
  },
]

interface CategoriesProps {}

const Categories: FC<CategoriesProps> = () => {
  const { product_categories } = useProductCategories()
  return (
    <div className='container flex flex-col lg:flex-row justify-between'>
      <div>
        <p className='text-xl font-bold'>Featured Categories</p>
        <p className='text-sm'>Shop what&apos;s popular now.</p>
      </div>
      <div className='max-w-[60rem] w-full'>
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
          {categories?.map((category) => {
            return (
              <SwiperSlide key={category.title}>
                <SmallCard image={category.image} title={category.title} />
              </SwiperSlide>
            )
          })}
        </Swiper>
      </div>
    </div>
  )
}

export default Categories
