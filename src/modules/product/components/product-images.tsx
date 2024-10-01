"use client"

import ImageMagnifier from "@/components/common/image-maginifier"
import OImage from "@/modules/common/components/o-image"
import { useState, type FC } from "react"
import { Swiper as ISwiper } from "swiper"
import { Navigation } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import { useProduct } from "../provider/product-provider"

interface ProductImagesProps {}

interface ProductImagesProps {}

const ProductImages: FC<ProductImagesProps> = () => {
  const { product } = useProduct()
  const [currentImage, setCurrentImage] = useState(0)
  const [swiperRef, setSwiperRef] = useState<ISwiper | null>(null)

  const handleThumbnailClick = (index: number) => {
    setCurrentImage(index)
    if (swiperRef) {
      swiperRef.slideTo(index)
    }
  }

  console.log("product", product)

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
          {product?.productThumbnail && (
            <SwiperSlide className='w-[100px] h-[100px] hover:cursor-pointer'>
              <div
                onClick={() => handleThumbnailClick(-1)}
                className='w-[100px] h-[100px] '
              >
                <OImage
                  width={300}
                  height={300}
                  className='rounded-lg w-full h-full object-cover'
                  alt={product?.productThumbnail?.alt}
                  src={product?.productThumbnail?.url ?? "/no-image.jpg"}
                  quality={100}
                />
              </div>
            </SwiperSlide>
          )}
          {product?.productImages?.map((image, index) => (
            <SwiperSlide
              className='w-[100px] h-[100px] hover:cursor-pointer'
              key={image.id}
            >
              <div
                onClick={() => handleThumbnailClick(index)}
                className='w-[100px] h-[100px] '
              >
                <OImage
                  width={200}
                  height={200}
                  className='rounded-lg w-full h-full object-cover'
                  alt={image?.image?.alt}
                  src={image?.image?.url ?? "/no-image.jpg"}
                  quality={100}
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      <div className='flex-1 lg:h-[415px] lg:w-[415px] max-w-[calc(100vw-2rem)]'>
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
          {product?.productThumbnail && (
            <SwiperSlide className='w-[315px] h-full aspect-square'>
              <ImageMagnifier
                src={product?.productThumbnail?.url}
                width={500}
                height={500}
                alt={product?.productThumbnail?.alt}
                className='border rounded border-gray-50 w-full h-full object-contain relative'
              />
            </SwiperSlide>
          )}
          {product?.productImages?.map((image) => (
            <SwiperSlide
              key={image.id}
              className='w-[315px] h-full aspect-square'
            >
              <ImageMagnifier
                src={image?.image?.url}
                width={500}
                height={500}
                alt={image?.image?.alt}
                className='border rounded border-gray-50 w-full h-full object-contain relative'
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  )
}

export default ProductImages
