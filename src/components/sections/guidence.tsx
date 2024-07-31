"use client"
import type { FC } from "react"

import { Anchor } from "@mantine/core"
import { Navigation } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import SmallCard from "../common/small-card"

const guidences = [
  {
    image:
      "https://www.sephora.com/contentimages/homepage/041624/cleanplanet.JPG?imwidth=53",
    title: "BeautyBarn Certified",
  },
  {
    image:
      "https://www.sephora.com/contentimages/homepage/060222/Homepage/RWD/CategoryTiles/homepage_featured_category_tile_BOB_us_rwd_slice.png?imwidth=53",
    title: "Exclusive Brands",
  },
  {
    image:
      "https://www.sephora.com/contentimages/homepage/111023/value%20size%2032@3x-1280x1280.png?imwidth=53",
    title: "Value Size Beauty",
  },
  {
    image:
      "https://www.sephora.com/contentimages/homepage/060222/Homepage/RWD/CategoryTiles/homepage_featured_category_tile_makeup_mascara_lipstick_us_ca_rwd_slice.jpg?imwidth=53",
    title: "No Makeup Makeup",
  },
  {
    title: "Best Affordable SkinCare",
    image:
      "https://www.sephora.com/contentimages/homepage/010124/hair%20girl.JPG?imwidth=53",
  },
  {
    title: "Shiny Hair Guide",
    image:
      "https://www.sephora.com/contentimages/homepage/060222/Homepage/RWD/CategoryTiles/homepage_featured_category_tile_healthy%20scalp%20guide_us_ca_rwd_slice.png?imwidth=53",
  },
  {
    title: "Fragnance Hub",
    image:
      "https://www.sephora.com/contentimages/homepage/010124/fragrance%20hub.JPG?imwidth=53",
  },
  {
    title: "Gifts",
    image:
      "https://www.sephora.com/contentimages/homepage/092022/Homepage/RWD/gifts%2032@3x.png?imwidth=53",
  },
]

interface GuidenceProps {}

const Guidence: FC<GuidenceProps> = () => {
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
