"use client";

import IconMe from "@/components/icons/icon-me";
import CustomSwiper from "@/modules/common/components/custom-swiper";
import { IProductReview } from "@/modules/types/product-review";
import { Rating } from "@mantine/core";
import Image from "next/image";
import { useEffect, useState, type FC } from "react";
import { IoCheckmark } from "react-icons/io5";
import ReviewImageModal from "./review-image-modal";

interface ReviewCardProps {
  review: IProductReview;
}

const ReviewCard: FC<ReviewCardProps> = ({ review }) => {
  const [imageModalOpened, setImageModalOpened] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  useEffect(() => {
    if (window.location.hash === `#review-${review.id}`) {
      document
        .getElementById(`review-${review.id}`)
        ?.scrollIntoView({ behavior: "smooth" });
    }
  }, [review.id]);

  const handleImageClick = (index: number) => {
    setSelectedImageIndex(index);
    setImageModalOpened(true);
  };

  return (
    <div
      id={`review-${review.id}`}
      className="flex flex-col lg:flex-row gap-3 py-3  pb-8"
    >
      <div className="lg:w-[200px] lg:min-w-[200px] flex justify-between lg:flex-col space-y-3">
        <div className="space-y-3 flex flex-col">
          <Rating value={review?.rating} color="primary" readOnly />
          {review.isPurchased && (
            <p className="text-xs text-emerald-600 font-light">
              Verified Purchase
            </p>
          )}
        </div>
        <p className="text-gray-500 text-sm">
          {new Date(review.createdAt).toLocaleDateString()}
        </p>
        <div className=" gap-1 items-center hidden lg:flex">
          <IoCheckmark className="text-emerald-600" />
          <p className="text-sm  font-light">Recommended</p>
        </div>
      </div>
      <div className="flex-1 lg:px-5 lg:border-r min-w-0">
        <h3 className="font-semibold mb-2 text-sm">{review?.title}</h3>
        {/* <div className='flex items-center gap-2 mb-2'>
          <Avatar src='https://images.unsplash.com/photo-1623387641784-69f0a320a7d8?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=250&q=80' />
          <p className='text-sm'>
            {review?.customer?.firstName || review.firstName}{" "}
            {review?.customer?.lastName || review.lastName}
          </p>
        </div> */}
        <p className="text-sm mb-4">{review?.comment}</p>

        {/* Review Images Slider */}
        {(review?.images?.length || 0) > 0 && (
          <div className="mb-4 max-w-full overflow-hidden review-images-swiper">
            <CustomSwiper
              swiperOptions={{
                slidesPerView: "auto",
                spaceBetween: 12,
              }}
              swiperSlideProps={{
                style: { width: "100px" },
              }}
            >
              {review?.images?.map((image, index) => (
                <div
                  key={image.id}
                  onClick={() => handleImageClick(index)}
                  className="relative w-[100px] h-[100px] rounded-lg overflow-hidden cursor-pointer border border-gray-200 hover:border-primary-400 transition-all hover:shadow-md"
                >
                  <Image
                    src={`${process.env.NEXT_PUBLIC_ASSETS_URL}/${image.imagePath}`}
                    alt={`Review image ${index + 1}`}
                    fill
                    className="object-cover"
                    sizes="100px"
                  />
                </div>
              ))}
            </CustomSwiper>
          </div>
        )}

        <div className="flex  lg:flex-col flex-row items-center gap-2 justify-between">
          <div className=" gap-1 items-center lg:hidden flex">
            <IoCheckmark className="text-emerald-600" />
            <p className="text-sm  font-light">Recommended</p>
          </div>
          {/* <div className='flex items-center gap-2'>
            <button className='text-sm text-gray-500'>Helpful?</button>
            <Button
              variant='subtle'
              color='primary'
              size='compact-xs'
              className='flex text-sm gap-1 items-center'
            >
              <BiLeftArrow className='rotate-90' />
              <p className='text-sm text-gray-500'>(0)</p>
            </Button>
            <Divider orientation='vertical' />
            <Button
              variant='subtle'
              color='primary'
              size='compact-xs'
              className='flex text-sm gap-1 items-center'
            >
              <BiLeftArrow className='-rotate-90' />
              <p className='text-sm text-gray-500'>(0)</p>
            </Button>
          </div> */}
        </div>
      </div>
      <div className="lg:w-[320px] lg:min-w-[320px] py-3 lg:py-0 border-t lg:border-t-0">
        <div className="px-2">
          <div className="flex gap-3">
            <IconMe className="w-8 h-8 hidden lg:block" />
            <div className="flex lg:flex-col items-center lg:items-start">
              <p className="text-sm font-semibold">
                {review?.customer?.firstName || review.firstName}{" "}
                {review?.customer?.lastName || review.lastName}
              </p>

              {/* <BsDot className='text-black' /> */}
              {/* <p className='font-light text-sm'>
                Brown eyes, blonde hair, Light skin tone, Oily skin
              </p> */}
            </div>
          </div>
        </div>
      </div>

      {/* Image Modal */}
      <ReviewImageModal
        opened={imageModalOpened}
        onClose={() => setImageModalOpened(false)}
        review={review}
        selectedImageIndex={selectedImageIndex}
        onImageSelect={setSelectedImageIndex}
      />
    </div>
  );
};

export default ReviewCard;
