"use client"
import type { FC } from "react"
import Link from "next/link"
import { Navigation } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import SmallCard from "../components/small-card"

import { useStoreSetting } from "@/providers/store-setting-provider"



interface CategoriesProps {}

const Categories: FC<CategoriesProps> = () => {
  // const { product_categories } = useProductCategories()

const { title } = useStoreSetting()

  const categories = [
    {
      image: "/cat-1.png",
      title: "Makeup & tools",
    },
    {
      title: "Serums",
      image: "/cat-2.png",
    },
    {
      title: "Hair Styling & Treatments",
      image: "/cat-3.JPG",
    },
    {
      title: "For your skin type",
      image: "/cat-4.jpg",
    },
    {
      title: "Minis",
      image: "/cat-5.png",
    },
    {
      title: `${title} Collection`,
      image: "/cat-6.jpg",
    },
    {
      title: "Trending on Social",
      image: "/cat-7.JPG",
    },
    {
      title: "Sale",
      image: "/cat-8.jpg",
    },
  ]
  return (
    <div className='container flex flex-col lg:flex-row justify-between'>
      <div>
        <p className='text-xl font-bold'>Featured Categories</p>
        <p className='text-sm'>Shop what&apos;s popular now.</p>
      </div>
      <div className='max-w-[60rem] w-full'>
        <Swiper
          slidesPerView={4}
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
                <Link href='/categories/hair'>
                  <SmallCard image={category.image} title={category.title} />
                </Link>
              </SwiperSlide>
            )
          })}
        </Swiper>
      </div>
    </div>
  )
}

export default Categories
