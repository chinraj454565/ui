"use client"
import type { FC } from "react"
import { Navigation } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import ProductCard from "../common/product-card"

interface TrendingPicksProps {}

const TrendingPicks: FC<TrendingPicksProps> = () => {
  return (
    <div className='container'>
      <h2 className='ml-2 text-xl font-bold mt-5'>Trending Picks</h2>
      <Swiper
        breakpoints={{
          480: {
            slidesPerView: 2,
          },
          680: {
            slidesPerView: 3.5,
          },
          1024: {
            slidesPerView: 6,
          },
        }}
        slidesPerView={6}
        modules={[Navigation]}
        navigation
      >
        <SwiperSlide>
          <ProductCard
            image={"/product2.webp"}
            title='Summer Firdays'
            subtitle='Lip Butter Balms For Hydration & Shine'
            price={"$10.00 - $15.00"}
            number={1}
          />
        </SwiperSlide>
        <SwiperSlide>
          <ProductCard
            image={"/product2.webp"}
            title='Summer Firdays'
            subtitle='Lip Butter Balms For Hydration & Shine'
            price={"$10.00"}
            isNew={true}
            number={2}
          />
        </SwiperSlide>
        <SwiperSlide>
          <ProductCard
            image={"/product2.webp"}
            title='Summer Firdays'
            subtitle='Lip Butter Balms For Hydration & Shine'
            price={"$10.00 - $15.00"}
            isNew={true}
            number={3}
          />
        </SwiperSlide>
        <SwiperSlide>
          <ProductCard
            image={"/product2.webp"}
            title='Summer Firdays'
            subtitle='Lip Butter Balms For Hydration & Shine'
            price={"$10.00"}
            number={4}
          />
        </SwiperSlide>
        <SwiperSlide>
          <ProductCard
            image={"/product2.webp"}
            title='Summer Firdays'
            subtitle='Lip Butter Balms For Hydration & Shine'
            price={"$10.00 - $15.00"}
            isNew={true}
            number={5}
          />
        </SwiperSlide>
        <SwiperSlide>
          <ProductCard
            image={"/product2.webp"}
            title='Summer Firdays'
            subtitle='Lip Butter Balms For Hydration & Shine'
            price={"$10.00"}
            isNew={true}
            number={6}
          />
        </SwiperSlide>
        <SwiperSlide>
          <ProductCard
            image={"/product2.webp"}
            title='Summer Firdays'
            subtitle='Lip Butter Balms For Hydration & Shine'
            price={"$10.00 - $15.00"}
            isNew={true}
            number={7}
          />
        </SwiperSlide>
        <SwiperSlide>
          <ProductCard
            image={"/product2.webp"}
            title='Summer Firdays'
            subtitle='Lip Butter Balms For Hydration & Shine'
            price={"$10.00"}
            number={8}
          />
        </SwiperSlide>
        <SwiperSlide>
          <ProductCard
            image={"/product2.webp"}
            title='Summer Firdays'
            subtitle='Lip Butter Balms For Hydration & Shine'
            price={"$10.00 - $15.00"}
            isNew={true}
            number={9}
          />
        </SwiperSlide>
        <SwiperSlide>
          <ProductCard
            image={"/product2.webp"}
            title='Summer Firdays'
            subtitle='Lip Butter Balms For Hydration & Shine'
            price={"$10.00"}
            isNew={true}
            number={10}
          />
        </SwiperSlide>
        <SwiperSlide>
          <ProductCard
            image={"/product2.webp"}
            title='Summer Firdays'
            subtitle='Lip Butter Balms For Hydration & Shine'
            price={"$10.00 - $15.00"}
            isNew={true}
            number={11}
          />
        </SwiperSlide>
        <SwiperSlide>
          <ProductCard
            image={"/product2.webp"}
            title='Summer Firdays'
            subtitle='Lip Butter Balms For Hydration & Shine'
            price={"$10.00"}
            isNew={true}
            number={12}
          />
        </SwiperSlide>
      </Swiper>
    </div>
  )
}

export default TrendingPicks
