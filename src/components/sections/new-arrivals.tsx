"use client"
import type { FC } from "react"
import { Navigation } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import ProductCard from "../common/product-card"

interface NewArrivalsProps {}

const NewArrivals: FC<NewArrivalsProps> = () => {
  return (
    <div className='container'>
      <h2 className='ml-2 text-xl font-bold mt-5'>New Arrivals</h2>
      <Swiper
        slidesPerView={2}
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
        modules={[Navigation]}
        navigation
      >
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

export default NewArrivals
