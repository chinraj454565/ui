"use client";

import OImage from "@/modules/common/components/o-image";
import { useState, type FC } from "react";
import { Swiper as ISwiper } from "swiper";
import { Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { useProduct } from "../provider/product-provider";
import { IoIosHeart } from "react-icons/io";
import { ActionIcon } from "@mantine/core";
import { useAddToWishList } from "@/modules/wish-list/mutations/use-add-to-wish-list";
import { HiHeart, HiOutlineHeart } from "react-icons/hi2";
import { useRemoveFromWishList } from "@/modules/wish-list/mutations/use-remove-from-wish-list";
import { useSession } from "@/modules/auth/queries/use-session";
import { useAuthModalStore } from "@/modules/auth/store";
import { useIsProductInWishList } from "@/modules/wish-list/queries/use-is-product-in-wish-list";
import { useShowProductSoldLastMonth } from "@/modules/store-settings/hooks/use-show-product-sold-last-month";
import Image from "next/image";
import { cn } from "@/libs/cn";

interface ProductImagesProps {}

const ProductImages: FC<ProductImagesProps> = () => {
  const { product, currentVariant } = useProduct();
  const { isEnabled: isGloballyEnabled } = useShowProductSoldLastMonth();
  const [currentImage, setCurrentImage] = useState(0);
  const { isAuthenticated } = useSession();
  const { setCurrentView } = useAuthModalStore();

  const [swiperRef, setSwiperRef] = useState<ISwiper | null>(null);
  const { mutate: addToWishList, isPending: isAddingToWishList } =
    useAddToWishList();
  const { mutate: removeFromWishList, isPending: isRemovingFromWishList } =
    useRemoveFromWishList();
  const { data: isProductInWishList } = useIsProductInWishList(
    product?.variants[0]?.id,
  );

  console.log("Product=========================", product);

  const handleThumbnailClick = (index: number) => {
    setCurrentImage(index);
    if (swiperRef) {
      swiperRef.slideTo(index);
    }
  };

  const handleHeartClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isAuthenticated) {
      setCurrentView("sign-in-email");
      return;
    }
    const variantId = product?.variants?.[0]?.id;
    if (!variantId) return;
    if (isProductInWishList) {
      removeFromWishList(variantId);
    } else {
      addToWishList(variantId);
    }
  };

  // const thumbnails = currentVariant?.images?.length
  //   ? currentVariant.images
  //   : product?.productImages || []

  const thumbnails = product?.productImages || [];

  // Check if we should show units sold last month badge
  const productMetadata = product?.metadata as any;
  const showUnitsSold = productMetadata?.show_units_sold_last_month !== false;
  const unitsSoldCount = productMetadata?.units_sold_last_month || 0;
  const shouldShowUnitsSoldBadge =
    isGloballyEnabled && showUnitsSold && unitsSoldCount > 0;

  return (
    <div className="flex flex-col lg:flex-row gap-4">
      {/* Desktop Thumbnails */}
      <div className="w-[80px] hidden lg:block">
        <Swiper
          modules={[Navigation]}
          navigation={false}
          slidesPerView={4}
          onSlideChange={(swiper) => setCurrentImage(swiper.activeIndex)}
          spaceBetween={5}
          direction="vertical"
          className="h-[368px]"
        >
          {currentVariant?.thumbnail ? (
            <SwiperSlide className="w-[80px] h-[80px] hover:cursor-pointer">
              <div
                onClick={() => handleThumbnailClick(0)}
                className="w-[80px] h-[80px]"
              >
                <OImage
                  width={300}
                  height={300}
                  className="rounded-lg w-full max-w-[80px] max-h-[80px] object-cover "
                  alt={product?.title ?? ""}
                  src={currentVariant.thumbnail ?? "/no-image.jpg"}
                  quality={100}
                />
              </div>
            </SwiperSlide>
          ) : (
            product?.thumbnail && (
              <SwiperSlide className="w-[80px] h-[80px] hover:cursor-pointer">
                <div
                  onClick={() => handleThumbnailClick(0)}
                  className="w-[80px] h-[80px]"
                >
                  <OImage
                    width={300}
                    height={300}
                    className="rounded-lg w-full max-w-[80px] max-h-[80px] object-cover"
                    alt={product?.title}
                    src={product.thumbnail ?? "/no-image.jpg"}
                    quality={100}
                  />
                </div>
              </SwiperSlide>
            )
          )}
          {thumbnails.map((image, index) => (
            <SwiperSlide
              key={index}
              className="w-[80px] h-[80px] hover:cursor-pointer"
            >
              <div
                onClick={() => handleThumbnailClick(index + 1)}
                className="w-[80px] h-[80px] boder"
              >
                <OImage
                  width={200}
                  height={200}
                  className="rounded-lg !max-w-[80px] !max-h-[80px]  object-cover"
                  alt={product?.title ?? ""}
                  src={image.image ?? "/no-image.jpg"}
                  quality={100}
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Main Image + Tags */}
      <div className="flex-1   lg:w-[415px] max-w-full max-h-[380px] mx-auto flex items-center justify-center relative ">
        {/* Main Image Swiper */}
        <Swiper
          className="w-full max-h-[368px] flex items-center justify-center relative border border-[#C5C5C5] rounded-primary"
          modules={[Navigation]}
          navigation={false}
          onSwiper={(swiper) => setSwiperRef(swiper)}
          slidesPerView={1}
          spaceBetween={10}
        >
          {/* {currentVariant?.thumbnail ? (
            <SwiperSlide className='w-full max-h-[368px] flex justify-center items-center '>
              <div className='w-full max-h-[368px] aspect-square  rounded-primary flex items-center justify-center bg-white overflow-hidden'>
                <OImage
                  src={currentVariant?.thumbnail ?? "/no-image.jpg"}
                  width={500}
                  height={500}
                  alt={product?.title ?? ""}
                  className='max-h-[368px] object-contain w-full h-full '
                />
              </div>
            </SwiperSlide>
          ) : (
            product?.thumbnail && ( */}
          <SwiperSlide className="w-full max-h-[368px] flex justify-center items-center ">
            <div className="w-full max-h-[368px] aspect-square  rounded-primary flex items-center justify-center bg-white overflow-hidden">
              <OImage
                src={product?.thumbnail ?? "/no-image.jpg"}
                width={500}
                height={500}
                alt={product?.title ?? ""}
                className="max-h-[380px] object-contain w-full h-full "
              />
            </div>
          </SwiperSlide>
          {/* )
          )} */}
          {thumbnails.map((image) => (
            <SwiperSlide
              key={image.id}
              className="w-full flex justify-center items-center max-h-[368px]"
            >
              <OImage
                src={image.image}
                width={500}
                height={500}
                alt={product?.title ?? ""}
                className="max-h-[368px] object-contain w-full h-full "
              />
            </SwiperSlide>
          ))}
          {/* Tags — absolute positioning */}
          {/* <div className='absolute top-2 left-2 z-10'>
            <span className='flex items-center gap-1 bg-[#DA708A] text-white mt-2 text-xs px-2 py-1 rounded-md font-medium shadow'>
              <IoIosHeart className='text-white text-base' />
              Wishlisted by 50 people
            </span>
          </div> */}

          <div className="absolute top-2 right-2 z-10">
            <ActionIcon
              variant="subtle"
              radius="xl"
              loading={isAddingToWishList || isRemovingFromWishList}
              onClick={handleHeartClick}
            >
              {isProductInWishList ? <HiHeart /> : <HiOutlineHeart />}
            </ActionIcon>
          </div>
        </Swiper>
        {shouldShowUnitsSoldBadge && (
          <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 z-10">
            <span className="flex items-center gap-1.5 sm:gap-2 bg-white text-[11px] sm:text-sm px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-md border border-gray-300 shadow-sm font-medium text-gray-700 whitespace-nowrap leading-tight min-w-[180px]">
              <Image
                src="/images/svg/ok.svg"
                alt="ok icon"
                width={14}
                height={14}
                className="sm:w-[18px] sm:h-[18px] shrink-0"
              />
              <span className="truncate">
                {unitsSoldCount}+ units sold last month
              </span>
            </span>
          </div>
        )}
      </div>

      {/* Mobile Thumbnails */}
      <div className="mt-3 block lg:hidden mx-auto w-full max-w-full ">
        <div className="flex gap-2 justify-center overflow-x-auto">
          {thumbnails?.map((img, index) => (
            <div
              key={index}
              onClick={() => handleThumbnailClick(index + 1)}
              className={cn(
                "w-[60px] h-[60px] md:w-[120px] md:h-[120px] flex-shrink-0 cursor-pointer border p-1",
                currentImage === index + 1
                  ? "border-black"
                  : "border-[#d9d9d9]",
              )}
            >
              <OImage
                width={50}
                height={50}
                src={img.image}
                alt={product?.title ?? ""}
                className="w-[50px] h-[50px] md:w-[110px] md:h-[110px] object-cover rounded-none"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductImages;
