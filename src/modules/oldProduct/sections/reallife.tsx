import type { FC } from "react"
import { Navigation } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import RealLifeCard from "../components/real-life-card"

interface ReallifeProps {}

const Reallife: FC<ReallifeProps> = () => {
  return (
    <div>
      <div className='space-y-2 '>
        <h2 className='text-xl font-bold'>See it in Real Life</h2>
        <p className='text-sm'>
          Mention @beautybarn for a chance to be featured or upload to Gallery.
        </p>
        <p className='text-blue-500 text-sm'>+ Add your photo</p>
      </div>
      <Swiper
        modules={[Navigation]}
        slidesPerView={"auto"}
        spaceBetween={5}
        navigation
      >
        {Array.from({ length: 10 }).map((_, index) => (
          <SwiperSlide key={index} className='py-2 w-[188px]'>
            <RealLifeCard />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  )
}

export default Reallife
