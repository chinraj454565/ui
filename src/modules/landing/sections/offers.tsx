"use client"
import { Anchor } from "@mantine/core"
import type { FC } from "react"
import { Navigation } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import OfferCard from "../components/offer-card"

interface OffersProps {}

const Offers: FC<OffersProps> = () => {
  return (
    <div className='container'>
      <div className='justify-between flex items-center'>
        <h2 className='ml-2 text-xl font-bold mt-5'>Beauty Offers</h2>
        <Anchor href='/products' className='text-blue-500' size='xs'>
          Show more
        </Anchor>
      </div>
      <Swiper
        breakpoints={{
          480: {
            slidesPerView: 2,
          },
          680: {
            slidesPerView: 3.5,
          },
          1024: {
            slidesPerView: 5,
          },
        }}
        slidesPerView={2}
        modules={[Navigation]}
        navigation
      >
        <SwiperSlide className='h-full'>
          <OfferCard
            label={"2 days left"}
            image={"/product.png"}
            title='Summer Firdays'
            subtitle='Lip Butter Balms For Hydration & Shine'
            content='Save 20% on all lip butter balms'
            link='/products'
            detailsLink='/products/lip-butter-balms'
          />
        </SwiperSlide>
        <SwiperSlide>
          <OfferCard
            label={"2 days left"}
            image={"/product2.webp"}
            title='Summer Firdays'
            subtitle='Lip Butter Balms For Hydration & Shine'
            content='Save 20% on all lip butter balms'
            link='/products'
            detailsLink='/products/lip-butter-balms'
          />
        </SwiperSlide>
        <SwiperSlide>
          <OfferCard
            image={"/product2.webp"}
            title='Summer Firdays'
            subtitle='Lip Butter Balms For Hydration & Shine'
            content='Save 20% on all lip butter balms'
            link='/products'
            detailsLink='/products/lip-butter-balms'
          />
        </SwiperSlide>
        <SwiperSlide>
          <OfferCard
            image={"/product2.webp"}
            title='Summer Firdays'
            subtitle='Lip Butter Balms For Hydration & Shine'
            content='Save 20% on all lip butter balms'
            link='/products'
            detailsLink='/products/lip-butter-balms'
          />
        </SwiperSlide>
        <SwiperSlide>
          <OfferCard
            image={"/product2.webp"}
            title='Summer Firdays'
            subtitle='Lip Butter Balms For Hydration & Shine'
            content='Save 20% on all lip butter balms'
            link='/products'
            detailsLink='/products/lip-butter-balms'
          />
        </SwiperSlide>
        <SwiperSlide>
          <OfferCard
            image={"/product2.webp"}
            title='Summer Firdays'
            subtitle='Lip Butter Balms For Hydration & Shine'
            content='Save 20% on all lip butter balms'
            link='/products'
            detailsLink='/products/lip-butter-balms'
          />
        </SwiperSlide>
        <SwiperSlide>
          <OfferCard
            image={"/product2.webp"}
            title='Summer Firdays'
            subtitle='Lip Butter Balms For Hydration & Shine'
            content='Save 20% on all lip butter balms'
            link='/products'
            detailsLink='/products/lip-butter-balms'
          />
        </SwiperSlide>
        <SwiperSlide>
          <OfferCard
            image={"/product2.webp"}
            title='Summer Firdays'
            subtitle='Lip Butter Balms For Hydration & Shine'
            content='Save 20% on all lip butter balms'
            link='/products'
            detailsLink='/products/lip-butter-balms'
          />
        </SwiperSlide>
      </Swiper>
    </div>
  )
}

export default Offers
