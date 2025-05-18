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

interface ReviewsProps {
  handler: string
}

const Reviews: FC<ReviewsProps> = ({ handler }) => {
  const { product } = useProduct()
  const { customer } = useSession()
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
        {!hasReviewed ? (
          <ProtectedLink
            href={`/product/${product?.handle}/review`}
            className='text-blue-500 text-sm'
          >
            Write a review
          </ProtectedLink>
        ) : null}
      </div>
      <div className='flex flex-wrap md:flex-nowrap'>
        {/* Left Section: max-width 80%, aligned left */}
        <div className='w-full md:w-1/2 max-w-[40%]'>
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
        <div className='w-full md:w-1/2 max-w-[40%] mx-auto flex justify-center items-center p-5 text-xs mt-10 md:mt-0 text-center'>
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

      {/* <div className='mt-10'>
				<div className='text-sm'>Images From Reviews</div>
				<Swiper
					modules={[Navigation]}
					slidesPerView={'auto'}
					spaceBetween={5}
					navigation
				>
					{Array.from({ length: 10 }).map((_, index) => (
						<SwiperSlide
							key={index}
							className='aspect-square w-[136px] md:w-[188px] h-full py-2'
						>
							<Image
								width={100}
								height={100}
								unoptimized
								className='w-full h-full object-cover rounded hover:-translate-y-1 transition-all duration-300'
								src={'/review-img.jpeg'}
								alt={`review-image-${index}`}
							/>
						</SwiperSlide>
					))}
				</Swiper>
			</div> */}
      <div className='mt-4'>
        {/* <ScrollArea h={60} className='w-full'>
					<div className='flex container gap-2'>
						<ActionIcon
							variant='filled'
							color='rgb(238, 238, 238)'
							size='lg'
							radius='xl'
							className='font-light text-black hover:text-black'
						>
							<IoSearchOutline />
						</ActionIcon>
						<Button
							variant='filled'
							color='rgb(238, 238, 238)'
							size='xs'
							radius='xl'
							className='font-light text-black hover:text-black'
						>
							Sort
						</Button>
						<Button
							variant='filled'
							color='rgb(238, 238, 238)'
							size='xs'
							radius='xl'
							className='font-light text-black hover:text-black'
							rightSection={<FaChevronDown />}
						>
							Rating
						</Button>
						<Button
							variant='filled'
							color='rgb(238, 238, 238)'
							size='xs'
							radius='xl'
							className='font-light text-black hover:text-black'
						>
							Verified Purchases
						</Button>
						<Button
							variant='filled'
							color='rgb(238, 238, 238)'
							size='xs'
							radius='xl'
							className='font-light text-black hover:text-black'
						>
							Non-Incentivized Reviews Only
						</Button>
						<Button
							variant='filled'
							color='rgb(238, 238, 238)'
							size='xs'
							radius='xl'
							className='font-light text-black hover:text-black'
							rightSection={<FaChevronDown />}
						>
							Shade
						</Button>
						<Button
							variant='filled'
							color='rgb(238, 238, 238)'
							size='xs'
							radius='xl'
							className='font-light text-black hover:text-black'
							rightSection={<FaChevronDown />}
						>
							Hair Type
						</Button>
						<Button
							variant='filled'
							color='rgb(238, 238, 238)'
							size='xs'
							radius='xl'
							className='font-light text-black hover:text-black'
							rightSection={<FaChevronDown />}
						>
							Hair Color
						</Button>
						<Button
							variant='filled'
							color='rgb(238, 238, 238)'
							size='xs'
							radius='xl'
							className='font-light text-black hover:text-black'
							rightSection={<FaChevronDown />}
						>
							Hair Concerns
						</Button>
						<Button
							variant='filled'
							color='rgb(238, 238, 238)'
							size='xs'
							radius='xl'
							className='font-light text-black hover:text-black'
							rightSection={<FaChevronDown />}
						>
							Age Range
						</Button>
						<Button
							variant='filled'
							color='rgb(238, 238, 238)'
							size='xs'
							radius='xl'
							className='font-light text-black hover:text-black'
							rightSection={<FaChevronDown />}
						>
							Content
						</Button>
					</div>
				</ScrollArea> */}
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
