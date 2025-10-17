"use client";

import { useSession } from "@/modules/auth/queries/use-session";
import ProtectedLink from "@/modules/common/components/protected-link";
import { useAverageRating } from "@/modules/product-review/queries/use-average-rating";
import { useCheckReview } from "@/modules/product-review/queries/use-check-review";
import { useProductReviews } from "@/modules/product-review/queries/use-product-reviews";
import { Anchor, Divider, Pagination, Rating } from "@mantine/core";
import { useRef, useState, type FC } from "react";
import { FaStar } from "react-icons/fa";
import ReviewProgress from "../components/progress";
import ReviewCard from "../components/review-card";
import { useProduct } from "../provider/product-provider";
import { useIsReviewModuleEnabled } from "@/modules/core/queries/use-is-review-enabled";

interface ReviewsProps {
  handler: string;
}

const Reviews: FC<ReviewsProps> = ({ handler }) => {
  const { product } = useProduct();
  const { customer } = useSession();
  const { isEnabled: isReviewModuleEnabled } = useIsReviewModuleEnabled();
  const { data: hasReviewed } = useCheckReview(
    product?.id as string,
    customer?.id as string
  );
  const [page, setPage] = useState(1);
  const { averageRating } = useAverageRating(product?.id as string);
  const reviewsRef = useRef<HTMLDivElement>(null);

  const params = {
    page: page,
    limit: 10,
    search: "",
    searchFields: "",
    sort: "",
  };

  const {
    reviews,
    isLoading: isLoadingReviews,
    meta,
  } = useProductReviews(product?.id as string, params);

  return (
    <>
      <div className="space-y-2 text-center mt-2" id="ratings">
        <h2 className="text-xl font-bold">Ratings</h2>
        <p className="text-sm mb-2 font-medium text-gray-600">
          From {averageRating?.totalReviews || 0} customers
        </p>

        <ProtectedLink
          href={`/product/${product?.handle}/review`}
          className="text-blue-500 text-sm"
        >
          Write a review
        </ProtectedLink>
      </div>

      <div className="lg:mt-5 flex justify-center">
        <div className=" lg:flex flex-col md:flex-row items-center md:items-start lg:gap-8 gap:2 max-w-4xl w-full px-4">
          {/* LEFT: Rating Average */}
          <div className="my-auto flex flex-col justify-center items-start w-full md:w-1/3  ">
            <div className="flex items-center space-x-3">
              <p className="text-4xl font-bold text-black leading-none mr-2">
                {averageRating?.averageRating?.toFixed(1) || "0.0"}
                <span className="text-base text-gray-500 font-normal">/5</span>
              </p>
              <div className="flex flex-col">
                <Rating
                  readOnly
                  value={Number(averageRating?.averageRating || 0)}
                  fractions={2}
                  color="yellow"
                  size="md"
                />
                <p className="text-sm  font-medium mt-1">
                  Based on {averageRating?.totalReviews || 0} Reviews
                </p>
              </div>
            </div>
          </div>
          <Divider orientation="vertical" />

          <div className="w-full md:w-2/3">
            <div className="space-y-2">
              <ReviewProgress
                value={averageRating?.ratingCounts[5] || 0}
                total={averageRating?.totalReviews || 0}
                label="5"
              />
              <ReviewProgress
                value={averageRating?.ratingCounts[4] || 0}
                total={averageRating?.totalReviews || 0}
                label="4"
              />
              <ReviewProgress
                value={averageRating?.ratingCounts[3] || 0}
                total={averageRating?.totalReviews || 0}
                label="3"
              />
              <ReviewProgress
                value={averageRating?.ratingCounts[2] || 0}
                total={averageRating?.totalReviews || 0}
                label="2"
              />
              <ReviewProgress
                value={averageRating?.ratingCounts[1] || 0}
                total={averageRating?.totalReviews || 0}
                label="1"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="mt-8 max-w-7xl mx-auto px-4" ref={reviewsRef}>
        {reviews?.length && (
          <p className="text-xs font-light mb-3 text-gray-500">
            Viewing {reviews.length} of {meta?.total || 0} reviews
          </p>
        )}

        <div className="divide-y divide-gray-100">
          {reviews?.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>

        {meta && meta.lastPage > 1 && (
          <Pagination
            className="mt-8 mb-3"
            total={meta.lastPage}
            value={page}
            onChange={(newPage) => {
              setPage(newPage);
              // Scroll to the reviews section with offset for sticky headers
              if (reviewsRef.current) {
                const elementPosition =
                  reviewsRef.current.getBoundingClientRect().top;
                const offsetPosition =
                  elementPosition + window.pageYOffset - 20;

                window.scrollTo({
                  top: offsetPosition,
                  behavior: "smooth",
                });
              }
            }}
            classNames={{
              control: "!border-none font-bold",
            }}
            color="primary"
          />
        )}
      </div>
    </>
  );
};

export default Reviews;
