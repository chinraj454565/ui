"use client"

import { Swiper, SwiperSlide } from "swiper/react"
import { Navigation } from "swiper/modules"
import { Rating, Select } from "@mantine/core"
import Image from "next/image"
import "swiper/css"
import "swiper/css/navigation"
import { useProduct } from "../provider/product-provider"
import { useSession } from "@/modules/auth/queries/use-session"
import { useIsReviewModuleEnabled } from "@/modules/core/queries/use-is-review-enabled"
import { useCheckReview } from "@/modules/product-review/queries/use-check-review"
import { useEffect, useState } from "react"
import { useAverageRating } from "@/modules/product-review/queries/use-average-rating"
import { useProductReviews } from "@/modules/product-review/queries/use-product-reviews"
import { IProductReview } from "@/modules/types/product-review"
import clsx from "clsx"
import { HiChevronDown } from "react-icons/hi2"

const sortOptions = [
  { value: "-createdAt", label: "Latest" },
  { value: "createdAt", label: "Oldest" },
  { value: "-rating", label: "Highest Rated" },
  { value: "rating", label: "Lowest Rated" },
]

export default function ReviewSlider() {
  const { product } = useProduct()
  const { customer } = useSession()
  const { isEnabled: isReviewModuleEnabled } = useIsReviewModuleEnabled()
  const { data: hasReviewed } = useCheckReview(
    product?.id as string,
    customer?.id as string
  )
  const { averageRating } = useAverageRating(product?.id as string)

  const [page, setPage] = useState(1)
  const [allReviews, setAllReviews] = useState<IProductReview[]>([])
  const [sort, setSort] = useState("-createdAt")

  const params = {
    page,
    limit: 10,
    search: "",
    searchFields: "",
    sort,
  }

  const {
    reviews,
    isLoading: isLoadingReviews,
    meta,
  } = useProductReviews(product?.id as string, params)

  useEffect(() => {
    if (reviews) {
      setAllReviews((prev) => {
        const existingIds = new Set(prev.map((r) => r.id))
        const newReviews = reviews.filter(
          (r: IProductReview) => !existingIds.has(r.id)
        )
        return [...prev, ...newReviews]
      })
    }
  }, [reviews])

  useEffect(() => {
    setPage(1)
    setAllReviews([])
  }, [sort])

  const shimmerSlides = Array.from({ length: 3 })

  return (
    <div className='container mx-auto px-4 py-6'>
      <div className='flex items-center justify-between mb-4'>
        <h2 className='text-xl font-bold'>Reviews</h2>
        <div className='flex items-center gap-2 text-sm text-gray-500'>
          <span>Sort by:</span>
          <div className='relative flex items-center'>
            <Select
              data={sortOptions}
              value={sort}
              onChange={(value) => setSort(value || "-createdAt")}
              variant='unstyled'
              size='xs'
              withCheckIcon={false}
              rightSection={
                <HiChevronDown size={14} className='text-gray-500' />
              }
              rightSectionWidth={14}
              classNames={{
                root: "w-auto",
                input:
                  "font-semibold text-black cursor-pointer !pr-4 max-w-[100px]",
                dropdown: "z-[1000] min-w-[160px]",
              }}
              styles={{
                input: {
                  paddingRight: "0px",
                  display: "flex",
                  alignItems: "center",
                  gap: "2px",
                },
              }}
            />
          </div>
        </div>
      </div>

      <Swiper
        slidesPerView='auto'
        spaceBetween={20}
        navigation
        modules={[Navigation]}
        className='review-swiper'
        onReachEnd={() => {
          if (meta && page < meta.lastPage) {
            setPage((prev) => prev + 1)
          }
        }}
      >
        {isLoadingReviews && allReviews.length === 0
          ? shimmerSlides.map((_, i) => (
              <SwiperSlide
                key={`shimmer-${i}`}
                className='!w-[320px] flex-shrink-0'
              >
                <div className='h-full flex flex-col border rounded-lg p-4 bg-white shadow-sm min-h-[320px] animate-pulse'>
                  <div className='flex justify-between items-start'>
                    <div className='flex items-center gap-3'>
                      <div className='bg-gray-200 w-10 h-10 rounded-full' />
                      <div>
                        <div className='h-3 w-24 bg-gray-200 rounded mb-2' />
                        <div className='h-2 w-20 bg-gray-200 rounded' />
                      </div>
                    </div>
                    <div className='h-2 w-14 bg-gray-200 rounded' />
                  </div>

                  <div className='mt-4'>
                    <div className='h-3 w-24 bg-gray-200 rounded mb-2' />
                    <div className='h-3 w-3/4 bg-gray-200 rounded mb-1' />
                    <div className='h-3 w-full bg-gray-200 rounded mb-1' />
                    <div className='h-3 w-5/6 bg-gray-200 rounded mb-1' />
                    <div className='h-3 w-3/5 bg-gray-200 rounded' />
                  </div>

                  <div className='flex gap-2 mt-4'>
                    <div className='w-[60px] h-[60px] bg-gray-200 rounded-md' />
                    <div className='w-[60px] h-[60px] bg-gray-200 rounded-md' />
                  </div>
                </div>
              </SwiperSlide>
            ))
          : allReviews.map((review) => (
              <SwiperSlide key={review.id} className='!w-[320px] flex-shrink-0'>
                <div className='h-full flex flex-col justify-between border rounded-lg p-4 bg-white shadow-sm min-h-[320px]'>
                  <div>
                    <div className='flex justify-between items-start'>
                      <div className='flex items-center gap-3'>
                        <div className='bg-gray-200 w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold'>
                          {review.customer?.firstName?.[0]}
                          {review.customer?.lastName?.[0]}
                        </div>
                        <div>
                          <p className='text-sm font-semibold'>
                            {review.firstName} {review.lastName}
                          </p>

                          <div className='flex items-center gap-1 text-xs '>
                            <Image
                              src='/svg/verified.svg'
                              alt='Verified'
                              width={10}
                              height={10}
                            />
                            <span>Verified Buyer</span>
                          </div>
                        </div>
                      </div>
                      <p className='text-xs text-gray-500'>
                        {new Date(review.createdAt).toLocaleDateString()}
                      </p>
                    </div>

                    <div className='mt-2'>
                      <Rating value={review.rating} readOnly color='yellow' />
                      <h3 className='font-bold text-sm mt-1'>{review.title}</h3>
                      <p className='text-sm text-gray-700 mt-2 line-clamp-5'>
                        {review.comment}
                      </p>
                    </div>
                  </div>

                  <div className='flex gap-2 mt-4'>
                    {[1, 2].map((_, idx) => (
                      <Image
                        key={idx}
                        src={`/review/${(review.rating % 4) + 1}.png`}
                        alt='review'
                        width={60}
                        height={60}
                        className='rounded-md object-cover'
                      />
                    ))}
                  </div>
                </div>
              </SwiperSlide>
            ))}
      </Swiper>
    </div>
  )
}
