"use client"

import { Swiper, SwiperSlide } from "swiper/react"
import { Navigation } from "swiper/modules"
import { Divider, Rating, Select } from "@mantine/core"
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
import { useMediaQuery } from "@mantine/hooks"
import { ReviewCardSkeleton } from "../components/review-skeleton"
import CustomSwiper from "@/modules/common/components/custom-swiper"
import { default as DSwiper } from "swiper"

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
  const [swiper, setSwiper] = useState<DSwiper | null>(null)

  const isMobile = useMediaQuery("(max-width: 639px)")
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

  const loadMore = () => {
    if (meta && page < meta.lastPage) {
      setPage((prev) => prev + 1)
    }
  }

  const ReviewCardMobile = ({ review }: { review: IProductReview }) => (
    <div className='flex flex-col gap-2 py-3 border-b last:border-none text-sm'>
      <div className='flex items-start gap-2'>
        {/* Avatar Circle */}
        <div className='bg-gray-200 w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold uppercase'>
          {review.firstName
            ? review.firstName?.[0]
            : review?.customer?.firstName?.[0]}
          {review.lastName
            ? review.lastName?.[0]
            : review?.customer?.lastName?.[0]}
        </div>

        {/* Name, Verified, Date */}
        <div className='flex flex-col flex-grow'>
          <div className='flex justify-between items-center'>
            <span className='font-medium'>
              {review.firstName} {review.lastName}
            </span>
            <span className='text-[10px] text-gray-500'>
              {new Date(review.createdAt).toLocaleDateString()}
            </span>
          </div>
          <div className='flex items-center text-[10px] text-gray-600 mt-0.5'>
            <Image
              src='/svg/verified.svg'
              alt='Verified'
              width={10}
              height={10}
            />
            <span className='ml-1'>Verified Buyer</span>
          </div>
        </div>
      </div>

      {/* Rating, Title, Comment */}
      <div className='pl-10'>
        <Rating value={review.rating} readOnly color='yellow' size='xs' />
        <p className='font-semibold mt-1'>{review.title}</p>
        <p className='text-gray-700 mt-1'>{review.comment}</p>

        {/* Images (if any) */}
        {/* <div className='flex gap-2 mt-2'>
          {[1, 2].map((_, idx) => (
            <Image
              key={idx}
              src={`/review/${(review.rating % 4) + 1}.png`}
              alt='review'
              width={50}
              height={50}
              className='rounded object-cover'
            />
          ))}
        </div> */}
      </div>
    </div>
  )
  const ReviewCard = ({ review }: { review: IProductReview }) => (
    <div className='h-full flex flex-col justify-between border rounded-lg p-3 sm:p-4 bg-white shadow-sm overflow-hidden'>
      <div className='flex flex-col gap-2 flex-grow'>
        <div className='flex justify-between items-start'>
          <div className='flex items-center gap-2 sm:gap-3'>
            <div className='bg-gray-200 w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-xs sm:text-sm font-semibold'>
              {review.customer?.firstName?.[0]}
              {review.customer?.lastName?.[0]}
            </div>
            <div>
              <p className='text-xs sm:text-sm font-semibold'>
                {review.firstName} {review.lastName}
              </p>
              <div className='flex items-center gap-1 text-[10px] sm:text-xs'>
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
          <p className='text-[10px] sm:text-xs text-gray-500'>
            {new Date(review.createdAt).toLocaleDateString()}
          </p>
        </div>

        <div>
          <Rating value={review.rating} readOnly color='yellow' size='xs' />
          <h3 className='font-bold text-xs sm:text-sm mt-1'>{review.title}</h3>
          <p className='text-xs sm:text-sm text-gray-700 mt-1 line-clamp-[5]'>
            {review.comment}
          </p>
        </div>
      </div>

      {/* <div className='flex gap-2 mt-3 sm:mt-4 h-[60px]'>
        {[1, 2].map((_, idx) => (
          <Image
            key={idx}
            src={`/review/${(review.rating % 4) + 1}.png`}
            alt='review'
            width={60}
            height={60}
            className='rounded-md object-cover w-[60px] h-[60px]'
          />
        ))}
      </div> */}
    </div>
  )

  return (
    <div className='container mx-auto px-4 py-6 pb-0'>
      <div className='flex items-center justify-between mb-3'>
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
            />
          </div>
        </div>
      </div>
      <Divider className='mb-5' />

      {isMobile ? (
        <>
          {isLoadingReviews && (
            <>
              <ReviewCardSkeleton />
              <ReviewCardSkeleton />
              <ReviewCardSkeleton />
            </>
          )}
          {allReviews.map((review) => (
            <ReviewCardMobile key={review.id} review={review} />
          ))}
          {meta && page < meta.lastPage && (
            <button
              onClick={loadMore}
              className='w-full font-semibold flex items-center justify-center gap-1 px-4 py-2 text-md mt-2'
            >
              Load More Reviews
              <svg
                xmlns='http://www.w3.org/2000/svg'
                className='h-4 w-4'
                fill='none'
                viewBox='0 0 24 24'
                stroke='currentColor'
                strokeWidth={2}
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  d='M19 9l-7 7-7-7'
                />
              </svg>
            </button>
          )}
        </>
      ) : (
        <CustomSwiper
          swiperSlideProps={{
            className: "!w-[250px] sm:!w-[320px] !h-[230px] flex-shrink-0 my-6",
          }}
          swiperOptions={{
            controller: {
              control: swiper,
            },
            slidesPerView: "auto",
            spaceBetween: 16,
            onSwiper: (swiper) => {
              setSwiper(swiper as DSwiper)
            },
          }}
        >
          {isLoadingReviews
            ? Array.from({ length: 3 }).map((_, i) => (
                <ReviewCardSkeleton key={`skeleton-${i}`} />
              ))
            : allReviews.map((review) => (
                <ReviewCard key={review.id} review={review} />
              ))}
        </CustomSwiper>
      )}
    </div>
  )
}
