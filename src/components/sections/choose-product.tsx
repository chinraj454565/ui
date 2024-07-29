"use client"
import type { FC } from "react"
import { Navigation } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import ProductCard from "../common/product-card"

interface ChooseProductProps {}

const ChooseProduct: FC<ChooseProductProps> = () => {
  return (
    <div className='container'>
      <h2 className='ml-2 text-xl font-bold mt-5'>Chosen For You</h2>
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
        slidesPerView={2}
        modules={[Navigation]}
        navigation
      >
        <SwiperSlide>
          <ProductCard
            image={"/product2.webp"}
            title='Summer Firdays'
            subtitle='Lip Butter Balms For Hydration & Shine'
            price={"$10.00 - $15.00"}
          />
        </SwiperSlide>
        <SwiperSlide>
          <ProductCard
            image={"/product2.webp"}
            title='Summer Firdays'
            subtitle='Lip Butter Balms For Hydration & Shine'
            price={"$10.00"}
            isNew={true}
          />
        </SwiperSlide>
        <SwiperSlide>
          <ProductCard
            image={"/product2.webp"}
            title='Summer Firdays'
            subtitle='Lip Butter Balms For Hydration & Shine'
            price={"$10.00 - $15.00"}
            isNew={true}
          />
        </SwiperSlide>
        <SwiperSlide>
          <ProductCard
            image={"/product2.webp"}
            title='Summer Firdays'
            subtitle='Lip Butter Balms For Hydration & Shine'
            price={"$10.00"}
          />
        </SwiperSlide>
        <SwiperSlide>
          <ProductCard
            image={"/product2.webp"}
            title='Summer Firdays'
            subtitle='Lip Butter Balms For Hydration & Shine'
            price={"$10.00 - $15.00"}
            isNew={true}
          />
        </SwiperSlide>
        <SwiperSlide>
          <ProductCard
            image={"/product2.webp"}
            title='Summer Firdays'
            subtitle='Lip Butter Balms For Hydration & Shine'
            price={"$10.00"}
            isNew={true}
          />
        </SwiperSlide>
        <SwiperSlide>
          <ProductCard
            image={"/product2.webp"}
            title='Summer Firdays'
            subtitle='Lip Butter Balms For Hydration & Shine'
            price={"$10.00 - $15.00"}
            isNew={true}
          />
        </SwiperSlide>
        <SwiperSlide>
          <ProductCard
            image={"/product2.webp"}
            title='Summer Firdays'
            subtitle='Lip Butter Balms For Hydration & Shine'
            price={"$10.00"}
          />
        </SwiperSlide>
        <SwiperSlide>
          <ProductCard
            image={"/product2.webp"}
            title='Summer Firdays'
            subtitle='Lip Butter Balms For Hydration & Shine'
            price={"$10.00 - $15.00"}
            isNew={true}
          />
        </SwiperSlide>
        <SwiperSlide>
          <ProductCard
            image={"/product2.webp"}
            title='Summer Firdays'
            subtitle='Lip Butter Balms For Hydration & Shine'
            price={"$10.00"}
            isNew={true}
          />
        </SwiperSlide>
        <SwiperSlide>
          <ProductCard
            image={"/product2.webp"}
            title='Summer Firdays'
            subtitle='Lip Butter Balms For Hydration & Shine'
            price={"$10.00 - $15.00"}
            isNew={true}
          />
        </SwiperSlide>
        <SwiperSlide>
          <ProductCard
            image={"/product2.webp"}
            title='Summer Firdays'
            subtitle='Lip Butter Balms For Hydration & Shine'
            price={"$10.00"}
            isNew={true}
          />
        </SwiperSlide>
      </Swiper>
    </div>
  )
}

export default ChooseProduct
