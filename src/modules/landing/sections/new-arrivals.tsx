"use client"
import { useProducts } from "medusa-react"
import { useState, type FC } from "react"
import { default as DSwiper } from "swiper"
import { Controller, Navigation } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import ProductCard from "../components/product-card"

interface NewArrivalsProps {}

const NewArrivals: FC<NewArrivalsProps> = () => {
  const { products, isLoading } = useProducts({
    expand: "variants.prices,images",
    limit: 10,
    order: "created_at",
  })
  const [newArrivalsSwiper, setNewArrivalsSwiper] = useState<DSwiper | null>(
    null
  )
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
        modules={[Navigation, Controller]}
        navigation
        onSwiper={(swiper) => setNewArrivalsSwiper(swiper)}
        controller={{ control: newArrivalsSwiper }}
      >
        {products && (
          <>
            {products.map((product) => {
              console.log(products)
              return (
                <SwiperSlide
                  className='h-auto p-3 max-h-[365px]'
                  key={product.id}
                >
                  <ProductCard product={product} />
                </SwiperSlide>
              )
            })}
          </>
        )}
      </Swiper>
    </div>
  )
}

export default NewArrivals
