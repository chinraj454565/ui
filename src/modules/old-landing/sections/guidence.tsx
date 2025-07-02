"use client"
import type { FC } from "react"

import { Anchor } from "@mantine/core"
import { Navigation } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import SmallCard from "../components/small-card"

import { useStoreSetting } from "@/providers/store-setting-provider"

interface GuidenceProps {}

const Guidence: FC<GuidenceProps> = () => {
  const { title } = useStoreSetting()

  const guidences = [
    {
      image: "/guide-1.jpg",
      title: `${title} Certified`,
    },
    {
      image: "/guide-2.png",
      title: "Exclusive Brands",
    },
    {
      image: "/guide-3.png",
      title: "Value Size Beauty",
    },
    {
      image: "/guide-4.jpg",
      title: "No Makeup Makeup",
    },
    {
      title: "Best Affordable SkinCare",
      image: "/guide-5.JPG",
    },
    {
      title: "Shiny Hair Guide",
      image: "/guide-6.png",
    },
    {
      title: "Fragrance Hub",
      image: "/guide-7.JPG",
    },
    {
      title: "Gifts",
      image: "/guide-8.JPG",
    },
  ]
  return (
    <div className='container flex flex-col lg:flex-row justify-between'>
      <div>
        <p className='text-xl font-bold'>Need a Little Guidance?</p>
        <p className='text-sm'>
          Check out our{" "}
          <Anchor href='/' underline='always'>
            Buying Guides
          </Anchor>
        </p>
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
          {guidences.map((guidence) => (
            <SwiperSlide key={guidence.title}>
              <SmallCard image={guidence.image} title={guidence.title} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  )
}

export default Guidence
