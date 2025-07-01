import { FC } from "react"
import { LuChevronLeft, LuChevronRight } from "react-icons/lu"
import { Navigation } from "swiper/modules"
import { Swiper, SwiperSlide, SwiperSlideProps } from "swiper/react"

interface CustomSwiperProps {
  children: React.ReactNode[]
  swiperSlideProps?: SwiperSlideProps
}

const CustomSwiper: FC<CustomSwiperProps> = ({
  children,
  swiperSlideProps,
}) => {
  return (
    <div className='custom-swiper-wrapper relative'>
      <Swiper
        modules={[Navigation]}
        className=''
        navigation={{
          nextEl: ".custom-swiper-next",
          prevEl: ".custom-swiper-prev",
        }}
        slidesPerView={"auto"}
        spaceBetween={12}
      >
        {children.map((child, index) => (
          <SwiperSlide key={index} {...swiperSlideProps}>
            {child}
          </SwiperSlide>
        ))}
      </Swiper>
      <div className='custom-swiper-next'>
        <LuChevronRight className='text-xl font-bold' strokeWidth={3} />
      </div>
      <div className='custom-swiper-prev'>
        <LuChevronLeft className='text-xl font-bold' strokeWidth={3} />
      </div>
    </div>
  )
}

export default CustomSwiper
