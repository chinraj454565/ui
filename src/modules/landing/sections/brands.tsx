"use client"
import { Anchor } from "@mantine/core"
import Link from "next/link"
import type { FC } from "react"
import { Swiper, SwiperSlide } from "swiper/react"
import BrandCard from "../components/brand-card"

import { Navigation } from "swiper/modules"

interface BrandsProps {}

const brands = [
  {
    image: "/brands/axis-y.jpg",
    title: "Axis-Y",
    description:
      "Korean beauty brand known for hydrating skincare and lip treatments",
    link: "/brands/axis-y",
    cta: "Shop Axis-Y",
    className: "bg-[#015D2C] text-white",
  },
  {
    image: "/brands/cosrx.jpg",
    title: "Cosrx",
    description:
      "Discover the power of snail mucin and other innovative Korean skincare ingredients",
    link: "/brands/cosrx",
    cta: "Shop Cosrx",
    className: "bg-[#F4D38F]",
  },
  {
    image: "/brands/dear-klairs.jpg",
    title: "Dear Klairs",
    description:
      "A brand that offers a range of skincare products that are designed to be gentle and effective",
    link: "/brands/dear-klairs",
    cta: "Shop Dear Klairs",
    className: "bg-black text-white",
  },
]

const Brands: FC<BrandsProps> = () => {
  return (
    <div className='container'>
      <div className='justify-between flex mb-3 items-center'>
        <h2 className='ml-2 text-xl font-bold my-8'>Featured Brands</h2>
        <Anchor
          component={Link}
          href='/brands'
          className='text-blue-500 font-bold'
          size='sm'
        >
          Show all
        </Anchor>
      </div>
      <Swiper
        modules={[Navigation]}
        className='products-carousel'
        navigation={true}
        slidesPerView={"auto"}
        spaceBetween={5}
      >
        {brands.map((brand, index) => (
          <SwiperSlide className='h-auto w-[300px] lg:w-[402.66px]' key={index}>
            <BrandCard
              image={brand.image || ""}
              title={brand.title || ""}
              description={brand.description || ""}
              link={brand.link || ""}
              cta={brand.cta || ""}
              className={brand.className || ""}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  )
}

export default Brands
