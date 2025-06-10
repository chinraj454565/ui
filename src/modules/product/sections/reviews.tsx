"use client"
import { useSession } from "@/modules/auth/queries/use-session"
import ProtectedLink from "@/modules/common/components/protected-link"
import { useAverageRating } from "@/modules/product-review/queries/use-average-rating"
import { useCheckReview } from "@/modules/product-review/queries/use-check-review"
import { useProductReviews } from "@/modules/product-review/queries/use-product-reviews"
import { Anchor, Pagination } from "@mantine/core"
import { useState, type FC } from "react"
import { FaStar } from "react-icons/fa"
import ReviewProgress from "../components/progress"
import ReviewCard from "../components/review-card"
import { useProduct } from "../provider/product-provider"
import { useIsReviewModuleEnabled } from "@/modules/core/queries/use-is-review-enabled"

interface ReviewsProps {
  handler: string
}

const Reviews: FC<ReviewsProps> = ({ handler }) => {
  const { product } = useProduct()
  const { customer } = useSession()
  const { isEnabled: isReviewModuleEnabled } = useIsReviewModuleEnabled()
  const { data: hasReviewed } = useCheckReview(
    product?.id as string,
    customer?.id as string
  )
  const [page, setPage] = useState(1)
  const { averageRating, isLoading: isLoadingAverageRating } = useAverageRating(
    product?.id as string
  )

  const params = {
    page: page,
    limit: 10,
    search: "",
    searchFields: "",
    sort: "",
  }

  const {
    reviews,
    isLoading: isLoadingReviews,
    meta,
  } = useProductReviews(product?.id as string, params)

  return (
    <>
      <div className='space-y-2 ' id='ratings'>
        <h2 className='text-xl font-bold'>Ratings & Reviews</h2>
        {!hasReviewed && isReviewModuleEnabled ? (
          <ProtectedLink
            href={`/product/${product?.handle}/review`}
            className='text-blue-500 text-sm'
          >
            Write a review
          </ProtectedLink>
        ) : null}
      </div>
      <div className='flex flex-wrap flex-col md:flex-row md:flex-nowrap'>
        {/* Left Section: max-width 80%, aligned left */}
        <div className='w-full md:w-1/2 md:max-w-[40%]'>
          <div className='pr-6'>
            <p className='text-sm mb-3'>Summary</p>
            <div className='flex items-center gap-5'>
              <div className='space-y-3 flex-1'>
                <ReviewProgress
                  value={averageRating?.ratingCounts[5] || 0}
                  total={averageRating?.totalReviews || 0}
                  label='5'
                />
                <ReviewProgress
                  value={averageRating?.ratingCounts[4] || 0}
                  total={averageRating?.totalReviews || 0}
                  label='4'
                />
                <ReviewProgress
                  value={averageRating?.ratingCounts[3] || 0}
                  total={averageRating?.totalReviews || 0}
                  label='3'
                />
                <ReviewProgress
                  value={averageRating?.ratingCounts[2] || 0}
                  total={averageRating?.totalReviews || 0}
                  label='2'
                />
                <ReviewProgress
                  value={averageRating?.ratingCounts[1] || 0}
                  total={averageRating?.totalReviews || 0}
                  label='1'
                />
              </div>
              <div className='flex flex-1 md:flex-none justify-center items-center flex-col'>
                <p className='text-2xl flex items-center gap-1 font-bold'>
                  {averageRating?.averageRating?.toFixed(1)} <FaStar />
                </p>
                <p className='text-sm'>{averageRating?.totalReviews} reviews</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Section: max-width 80%, centered */}
        <div className='w-full md:w-1/2 md:max-w-[40%] md:mx-auto flex md:justify-center md:items-center md:p-5 text-xs mt-10 md:mt-0 text-center'>
          <div>
            Product reviews are managed by a third party to verify authenticity
            and compliance with our{" "}
            <Anchor
              target='_blank'
              className='text-blue-500 text-xs'
              href='/ratings-and-review-guidelines'
            >
              Ratings & Reviews Guidelines
            </Anchor>
          </div>
        </div>
      </div>

      <div className='mt-4'>
        <div>
          {reviews?.length!! > 0 && (
            <p className='text-xs font-light'>
              Viewing {reviews?.length || 0} of {meta?.total || 0} reviews
            </p>
          )}
          <div className='divide-y-8 lg:divide-y'>
            {reviews?.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        </div>

        <Pagination
          className='mt-10 mb-10'
          total={meta?.lastPage as number}
          classNames={{
            control: "!border-none font-bold",
          }}
          onChange={(page) => {
            setPage(page)
          }}
          color='primary'
        />
      </div>
    </>
  )
}

export default Reviews
