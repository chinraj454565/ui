"use client"
import CustomSwiper from "@/modules/common/components/custom-swiper"
import ProductCard from "@/modules/common/components/product-card"
import { useProducts } from "@/modules/product/queries/use-products"
import { FC } from "react"

interface OffersSectionProps {}

const OffersSection: FC<OffersSectionProps> = () => {
  const { products } = useProducts({
    limit: 10,
    sort: "createdAt:desc",
  })
  console.log(products)
  return (
    <div className='container py-4'>
      <div className='bg-primary/60 rounded-lg '>
        <div className='flex'>
          <div className='bg-primary w-[200px] rounded-tl-xl text-center text-white'>
            <h2 className='text-lg py-1 font-bold'>Offers</h2>
          </div>
          <div className='flex-1'>
            <CustomSwiper swiperSlideProps={{ className: "w-[240px]" }}>
              {products?.map((product) => (
                <ProductCard key={product.id} product={product} />
              )) || []}
            </CustomSwiper>
          </div>
          <div className=' w-[150px]'></div>
        </div>
      </div>
    </div>
  )
}

export default OffersSection
