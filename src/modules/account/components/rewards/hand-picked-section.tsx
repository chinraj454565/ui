"use client"
import ResponseRender from "@/components/common/response-render"
import CustomSwiper from "@/modules/common/components/custom-swiper"
import ProductCard from "@/modules/common/components/product-card/product-card"
import ProductHorizontalCard from "@/modules/common/components/product-horizontal-card/product-card"
import ProductHorizontalCardLoader from "@/modules/common/components/product-horizontal-card/product-card-loader"
import BadgeCustom from "@/modules/landing/components/badge-custom"
import SectionHeading from "@/modules/landing/components/section-heading"
import { useProducts } from "@/modules/product/queries/use-products"
import SearchCard from "@/modules/search/components/search-card"
import SearchCardLoader from "@/modules/search/components/search-card-loader"
import { useSearchProducts } from "@/modules/search/queries/use-search"
import { IProduct } from "@/modules/types/product"
import { Badge, Skeleton, Text } from "@mantine/core"
import Link from "next/link"
import { FC, useEffect, useState } from "react"
import { LuChevronRight } from "react-icons/lu"
import { default as DSwiper } from "swiper"
import { buttonColors } from "@/components/data/bg-color"

interface HandPickedForYouSectionProps {
  disabled?: "enable" | "disable"
}

const pointRanges = [
  { label: "100 to 199", min: 100, max: 199 },
  { label: "200 to 499", min: 200, max: 4900 },
  { label: "500 +", min: 500, max: 399 },
]

interface HandPickedForYouSectionProps {}

const HandPickedForYouSection: FC<HandPickedForYouSectionProps> = ({}) => {
  const [swiper, setSwiper] = useState<DSwiper | null>(null)
  const [selectedRange, setSelectedRange] = useState(pointRanges[0])
  const [sortBy, setSortBy] = useState<string>("price-asc") // Default sort by price low to high
  const [products, setProducts] = useState<IProduct[]>([])

  const minPrice = selectedRange.min * 10
  const maxPrice = selectedRange.max ? selectedRange.max * 10 : undefined

  // Fetch products using the search API with price range filter
  const { data: searchResponse, isLoading } = useSearchProducts({
    limit: String(20),
    page: "1",
    minPrice: String(minPrice),
    maxPrice: maxPrice ? String(maxPrice) : undefined,
    sortBy: sortBy,
  })

  useEffect(() => {
    if (searchResponse?.pages[0]?.data?.data?.products) {
      // Filter products by price range if needed
      const filteredProducts =
        searchResponse.pages[0].data.data.products.filter(
          (product: IProduct) => {
            // Get the price of the first variant or use priceStart
            const productPrice =
              product.variants[0]?.currentPrice || product.priceStart

            // Check if the product price is within the range
            return (
              productPrice >= minPrice &&
              (!maxPrice || productPrice <= maxPrice)
            )
          }
        )

      setProducts(filteredProducts)
    }
  }, [searchResponse, minPrice, maxPrice])
  return (
    <div className='!mt-10 !mb-32 sm:max-w-xl md:max-w-3xl lg:max-w-2xl xl:max-w-4xl'>
      <div className=''>
        <SectionHeading title='Handpicked for You' />
      </div>

      <div className='mt-4 flex flex-nowrap gap-2 overflow-x-auto'>
        {pointRanges.map((range) => (
          <BadgeCustom
            key={range.label}
            label={range.label}
            isActive={selectedRange.label === range.label}
            onClick={() => setSelectedRange(range)}
          />
        ))}
      </div>

      <ResponseRender
        data={products}
        loading={isLoading}
        loader={
          <div>
            <div className='flex justify-end mb-4'>
              <Skeleton height={36} width={180} />
            </div>
            <CustomSwiper
              swiperOptions={{ slidesPerView: "auto", spaceBetween: 20 }}
              swiperSlideProps={{
                className:
                  "h-auto py-3 max-h-[500px] lg:max-h-[450px] w-[180px] md:w-[199px]",
              }}
            >
              {Array.from({ length: 8 }).map((_, index) => (
                <SearchCardLoader key={index} />
              ))}
            </CustomSwiper>
          </div>
        }
        render={(data) => (
          <div className='flex flex-col md:flex-row h-auto md:h-[410px]'>
            <div className='flex-1  bg-white md:h-[410px] py-3 h-auto w-[180px]  max-h-[500px] lg:max-h-[450px]  md:w-[199px]'>
              <CustomSwiper
                swiperOptions={{ slidesPerView: "auto" }}
                swiperSlideProps={{
                  className: "w-[245px] py-2 px-1 !mr-2",
                }}
              >
                {data.map((product, index) => {
                  const productPrice =
                    product.variants[0]?.currentPrice || product.priceStart
                  const requiredPoints = Math.ceil(productPrice / 10)

                  return (
                    <div className='relative' key={product.id || index}>
                      <SearchCard product={product} />
                      <Badge
                        className='absolute top-9 left-3 z-10 text-black rounded-[4px] bg-[#E2F2FF]'
                        variant='filled'
                        size='sm'
                      >
                        {requiredPoints} Points
                      </Badge>
                    </div>
                  )
                })}
              </CustomSwiper>
            </div>
          </div>
        )}
        empty={
          <div className='text-center py-10'>
            <Text className='text-2xl font-bold text-gray-700'>
              No products available for this points range
            </Text>
            <Text className='text-gray-500 mt-2'>
              Check back later for new reward products
            </Text>
          </div>
        }
      />
    </div>
  )
}

export default HandPickedForYouSection
