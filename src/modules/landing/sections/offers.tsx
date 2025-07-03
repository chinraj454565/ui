"use client"
import { getAsset } from "@/libs/util"
import { useBrands } from "@/modules/brands/queries/use-brands"
import CustomSwiper from "@/modules/common/components/custom-swiper"
import ProductCard from "@/modules/common/components/product-card/product-card"
import ProductCardLoader from "@/modules/common/components/product-card/product-card-loader"
import { useProducts } from "@/modules/product/queries/use-products"
import { Avatar } from "@mantine/core"
import Link from "next/link"
import { FC, useState } from "react"
import { default as DSwiper } from "swiper"

interface OffersSectionProps {}

const OffersSection: FC<OffersSectionProps> = () => {
  const { products, isLoading } = useProducts({
    limit: 10,
    search: "axis",
    searchFields: "title",
    sort: "reviewsCount:desc",
  })
  const { data: brands } = useBrands({
    limit: 3,
    page: 2,
  })
  const [swiper, setSwiper] = useState<DSwiper | null>(null)
  return (
    <div className='container py-4 mb-10'>
      <div className='bg-primaryLight rounded-lg '>
        <div className='flex h-[410px]'>
          <div className='w-[140px] rounded-tl-xl text-white'>
            <h2 className=' bg-primary text-center rounded-tl-xl text-lg py-1.5 font-bold'>
              Offers
            </h2>
            <div className='relative h-full'>
              <p className='text-4xl p-3 font-semibold text-left text-black h-full'>
                Deals
                <br /> of <br /> the <br /> week
              </p>
              <div className='p-3 absolute bottom-10'>
                <p className=' font-medium text-xs text-left mt-auto text-black'>
                  Brands spotlight of the week
                </p>
                <Avatar.Group>
                  {brands?.map((brand) => (
                    <Link
                      href={`/brands/${brand.handle}`}
                      key={brand.id}
                      aria-label={`View ${brand.title} products`}
                    >
                      <Avatar
                        key={brand.id}
                        src={getAsset(brand.image || "")}
                        alt={brand.title}
                        className='rounded-full'
                      />
                    </Link>
                  ))}
                </Avatar.Group>
              </div>
            </div>
          </div>
          <div className='flex-1 max-w-[1015px] bg-white h-[410px] py-3 relative'>
            <CustomSwiper
              className='-top-[30px] absolute left-0 right-0'
              swiperSlideProps={{
                className: "w-[245px]",
              }}
              id='offers'
              swiperOptions={{
                controller: {
                  control: swiper,
                },
                onSwiper: (swiper) => {
                  setSwiper(swiper)
                },
                spaceBetween: 12,
              }}
            >
              {isLoading
                ? Array.from({ length: 10 }).map((_, index) => (
                    <ProductCardLoader key={index} />
                  ))
                : products?.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  )) || []}
            </CustomSwiper>
          </div>
          <div className=' w-[70px]'></div>
        </div>
      </div>
    </div>
  )
}

export default OffersSection
