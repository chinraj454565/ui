"use client"

import { IProductReview, IProductReviewImage } from "@/modules/types/product-review"
import { Modal, Rating } from "@mantine/core"
import Image from "next/image"
import { FC } from "react"
import { IoCheckmark } from "react-icons/io5"
import CustomSwiper from "@/modules/common/components/custom-swiper"
import { SwiperSlide } from "swiper/react"

interface ReviewImageModalProps {
  opened: boolean
  onClose: () => void
  review: IProductReview
  selectedImageIndex: number
  onImageSelect: (index: number) => void
}

const ReviewImageModal: FC<ReviewImageModalProps> = ({
  opened,
  onClose,
  review,
  selectedImageIndex,
  onImageSelect,
}) => {
  const images = review.images?.filter((img) => img.isVisible).sort((a, b) => a.order - b.order) || []
  const selectedImage = images[selectedImageIndex]

  if (!images.length) return null

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      size="xl"
      centered
      padding="lg"
      classNames={{
        body: "p-0",
      }}
    >
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Left: Image Display */}
        <div className="space-y-4 p-4">
          <div className="relative w-full aspect-square rounded-lg overflow-hidden bg-gray-100">
            {selectedImage && (
              <Image
                src={`${process.env.NEXT_PUBLIC_ASSETS_URL}/${selectedImage.imagePath}`}
                alt={`Review image ${selectedImageIndex + 1}`}
                fill
                className="object-contain"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            )}
          </div>

          {/* Thumbnail Slider */}
          {images.length > 1 && (
            <div className="px-2">
              <CustomSwiper
                swiperOptions={{
                  slidesPerView: 4,
                  spaceBetween: 12,
                }}
              >
                {images.map((image, index) => (
                  <div
                    key={image.id}
                    onClick={() => onImageSelect(index)}
                    className={`relative w-20 h-20 rounded-md overflow-hidden cursor-pointer border-2 transition-all ${
                      index === selectedImageIndex
                        ? "border-primary-500 ring-2 ring-primary-200"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <Image
                      src={`${process.env.NEXT_PUBLIC_ASSETS_URL}/${image.imagePath}`}
                      alt={`Thumbnail ${index + 1}`}
                      fill
                      className="object-cover"
                      sizes="80px"
                    />
                  </div>
                ))}
              </CustomSwiper>
            </div>
          )}
        </div>

        {/* Right: Review Details */}
        <div className="p-6 bg-gray-50 space-y-4">
          {/* Rating */}
          <div className="space-y-2">
            <Rating value={review.rating} color="primary" readOnly size="md" />
            <h3 className="font-semibold text-lg">{review.title}</h3>
          </div>

          {/* Review Text */}
          <div className="space-y-2">
            <p className="text-gray-700 text-sm leading-relaxed">
              {review.comment}
            </p>
          </div>

          {/* Reviewer Info */}
          <div className="pt-4 border-t space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
                <span className="text-primary-700 font-semibold text-sm">
                  {(review.customer?.firstName || review.firstName)?.charAt(0)}
                  {(review.customer?.lastName || review.lastName)?.charAt(0)}
                </span>
              </div>
              <div>
                <p className="font-semibold text-sm">
                  {review.customer?.firstName || review.firstName}{" "}
                  {review.customer?.lastName || review.lastName}
                </p>
                <p className="text-gray-500 text-xs">
                  {new Date(review.createdAt).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
              </div>
            </div>

            {/* Verified Purchase Badge */}
            {review.isPurchased && (
              <div className="flex items-center gap-1 text-emerald-600">
                <IoCheckmark className="text-base" />
                <p className="text-xs font-medium">Verified Purchase</p>
              </div>
            )}
          </div>

          {/* Image Counter */}
          <div className="text-center text-gray-500 text-xs pt-2">
            Image {selectedImageIndex + 1} of {images.length}
          </div>
        </div>
      </div>
    </Modal>
  )
}

export default ReviewImageModal
