"use client"
import { Anchor } from "@mantine/core"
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
      <div className='justify-between flex items-center'>
        <h2 className='ml-2 text-xl font-bold mt-5'>New Arrivals</h2>
        <Anchor href='/products' className='text-blue-500' size='xs'>
          Show more
        </Anchor>
      </div>
      <Swiper
        slidesPerView='auto'
        spaceBetween={10}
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
                  className='h-auto py-3 w-[180px] md:w-[199px] max-h-[365px]'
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
