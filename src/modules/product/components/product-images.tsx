"use client"

import OImage from "@/modules/common/components/o-image"
import { useState, type FC } from "react"
import { Swiper as ISwiper } from "swiper"
import { Navigation } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import { useProduct } from "../provider/product-provider"
import { IoIosHeart } from "react-icons/io"
import { CiHeart } from "react-icons/ci"
import Image from "next/image"
import { ActionIcon } from "@mantine/core"
import { useAddToWishList } from "@/modules/wish-list/mutations/use-add-to-wish-list"
import { HiHeart, HiOutlineHeart } from "react-icons/hi2"
import { useRemoveFromWishList } from "@/modules/wish-list/mutations/use-remove-from-wish-list"
import { useSession } from "@/modules/auth/queries/use-session"
import { useAuthModalStore } from "@/modules/auth/store"
import { useIsProductInWishList } from "@/modules/wish-list/queries/use-is-product-in-wish-list"

interface ProductImagesProps {}

interface ProductImagesProps {}

const ProductImages: FC<ProductImagesProps> = () => {
  const { product, currentVariant } = useProduct()
  const [currentImage, setCurrentImage] = useState(0)
  const { isAuthenticated } = useSession()
  const { setCurrentView } = useAuthModalStore()

  const [swiperRef, setSwiperRef] = useState<ISwiper | null>(null)
  const { mutate: addToWishList, isPending: isAddingToWishList } =
    useAddToWishList()
  const { mutate: removeFromWishList, isPending: isRemovingFromWishList } =
    useRemoveFromWishList()

  const { data: isProductInWishList } = useIsProductInWishList(
    product?.variants[0]?.id
  )

  const handleThumbnailClick = (index: number) => {
    setCurrentImage(index)
    if (swiperRef) {
      swiperRef.slideTo(index)
    }
  }

  const handleHeartClick = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (!isAuthenticated) {
      setCurrentView("sign-in-email")
      return
    }
    const variantId = product?.variants?.[0]?.id
    if (!variantId) return
    if (isProductInWishList) {
      removeFromWishList(product?.variants[0]?.id)
    } else {
      addToWishList(product?.variants[0]?.id)
    }
  }

  return (
    <div className='flex gap-4'>
      <div className='w-[100px] hidden lg:block'>
        <Swiper
          modules={[Navigation]}
          navigation={true}
          slidesPerView={4}
          onSlideChange={(swiper) => setCurrentImage(swiper.activeIndex)}
          spaceBetween={5}
          direction='vertical'
          className=' h-[415px]'
        >
          {currentVariant?.thumbnail ? (
            <SwiperSlide className='w-[100px] h-[100px] hover:cursor-pointer'>
              <div
                onClick={() => handleThumbnailClick(-1)}
                className='w-[100px] h-[100px] '
              >
                <OImage
                  width={300}
                  height={300}
                  className='rounded-lg w-full h-full object-cover'
                  alt={product?.title ?? ""}
                  src={currentVariant.thumbnail ?? "/no-image.jpg"}
                  quality={100}
                />
              </div>
            </SwiperSlide>
          ) : (
            product?.thumbnail && (
              <SwiperSlide className='w-[100px] h-[100px] hover:cursor-pointer'>
                <div
                  onClick={() => handleThumbnailClick(-1)}
                  className='w-[100px] h-[100px] '
                >
                  <OImage
                    width={300}
                    height={300}
                    className='rounded-lg w-full h-full object-cover'
                    alt={product?.title}
                    src={product.thumbnail ?? "/no-image.jpg"}
                    quality={100}
                  />
                </div>
              </SwiperSlide>
            )
          )}
          {(currentVariant?.images?.length
            ? currentVariant.images
            : product?.productImages
          )?.map((image, index) => (
            <SwiperSlide
              className='w-[100px] h-[100px] hover:cursor-pointer'
              key={index}
            >
              <div
                onClick={() => handleThumbnailClick(index + 1)}
                className='w-[100px] h-[100px] '
              >
                <OImage
                  width={200}
                  height={200}
                  className='rounded-lg w-full h-full object-cover'
                  alt={product?.title ?? ""}
                  src={image.image ?? "/no-image.jpg"}
                  quality={100}
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      <div className='flex-1 lg:h-[415px] lg:w-[415px] max-w-[100vw] lg:max-w-[calc(100vw-2rem)] relative'>
        <div className='absolute top-2 left-2 z-10'>
          <span className='flex items-center gap-1 bg-[#DA708A] text-white mt-2 text-xs px-2 py-1 rounded-md font-medium shadow'>
            <IoIosHeart className='text-white text-base' />
            Wishlisted by 50 people
          </span>
        </div>

        <div className='absolute top-2 right-2 z-10'>
          <ActionIcon
            variant='subtle'
            radius='xl'
            loading={isAddingToWishList || isRemovingFromWishList}
            onClick={handleHeartClick}
            className='absolute top-2 right-2 z-10 lg:block hidden'
          >
            {isProductInWishList ? <HiHeart /> : <HiOutlineHeart />}
          </ActionIcon>
        </div>
        <Swiper
          className=' w-full h-full'
          modules={[Navigation]}
          navigation={true}
          onSwiper={(swiper) => setSwiperRef(swiper)}
          slidesPerView={"auto"}
          breakpoints={{
            1024: {
              slidesPerView: 1,
            },
          }}
        >
          {currentVariant?.thumbnail ? (
            <SwiperSlide className='w-[315px] h-full aspect-square'>
              <OImage
                src={currentVariant.thumbnail ?? "/no-image.jpg"}
                width={500}
                height={500}
                alt={product?.title ?? ""}
                className='border rounded border-gray-50 w-full h-full object-contain relative'
              />
            </SwiperSlide>
          ) : (
            product?.thumbnail && (
              <SwiperSlide className='w-[315px] h-full aspect-square'>
                <OImage
                  src={product.thumbnail ?? "/no-image.jpg"}
                  width={500}
                  height={500}
                  alt={product?.title ?? ""}
                  className='border rounded border-gray-50 w-full h-full object-contain relative'
                />
              </SwiperSlide>
            )
          )}
          {(currentVariant?.images?.length
            ? currentVariant.images
            : product?.productImages
          )?.map((image) => (
            <SwiperSlide
              key={image.id}
              className='w-[315px] h-full aspect-square'
            >
              <OImage
                src={image.image}
                width={500}
                height={500}
                alt={product?.title ?? ""}
                className='border rounded border-gray-50 w-full h-full object-contain relative'
              />
            </SwiperSlide>
          ))}
        </Swiper>
        <div className='absolute -bottom-4 left-1/2 transform -translate-x-1/2 z-10'>
          <span className='flex items-center gap-1.5 sm:gap-2 bg-white text-[11px] sm:text-sm px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-md border border-gray-300 shadow-sm font-medium text-gray-700 whitespace-nowrap leading-tight min-w-[180px]'>
            <Image
              src='/images/svg/ok.svg'
              alt='ok icon'
              width={14}
              height={14}
              className='sm:w-[18px] sm:h-[18px] shrink-0'
            />
            <span className='truncate'>100+ units sold last month</span>
          </span>
        </div>
      </div>
    </div>
  )
}

export default ProductImages
