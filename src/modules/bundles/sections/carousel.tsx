"use client"
import { useEffect, useState, type FC } from "react"
import { cn } from "@/libs/cn"
import { Autoplay, Pagination } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import CarouselCard from "@/modules/whats-new/sections/carousel-card"

export interface BrandBanner {
  id: string
  image: string
  link: string
}

interface CarouselProps {
  sliders: BrandBanner[]
}

const Carousel: FC<CarouselProps> = ({ sliders }) => {
  const [isInitialized, setIsInitialized] = useState(false)

  // Filter only sliders with images and links
  const activeSliders = sliders.filter(
  (slider) => Boolean(slider.image)
)


  // Clone slides if fewer than 3 to prevent white gaps
  const adjustedSliders =
    activeSliders.length < 3
      ? [...activeSliders, ...activeSliders.slice(0, 3 - activeSliders.length)]
      : activeSliders

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsInitialized(true)
    }, 100)
    return () => clearTimeout(timer)
  }, [])

  if (adjustedSliders.length === 0) {
    return null
  }

  return (
    <div className="relative w-full my-[6px] container mx-auto pb-8">
      <Swiper
        modules={[Pagination, Autoplay]}
        pagination={{
          clickable: true,
          bulletClass: "landing-pagination-bullet",
          bulletActiveClass: "landing-pagination-bullet-active",
        }}
        autoplay={{
          delay: 4000,
          disableOnInteraction: false,
        }}
        loop={adjustedSliders.length > 1}
        centeredSlides
        speed={800}
        spaceBetween={10}
        slidesPerView={1}
        onInit={() => setTimeout(() => setIsInitialized(true), 50)}
        className={`landing-carousel ${!isInitialized ? "initializing" : ""}`}
      >
        {adjustedSliders.map((slider, index) => (
          <SwiperSlide
            key={`${slider.id}-${index}`}
            className={cn(
              "w-full aspect-[1240/296]",
              isInitialized ? "transition-all duration-300" : ""
            )}
          >
            <CarouselCard
              image={slider.image}
              link={slider.link}
              alt={slider.id}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  )
}

export default Carousel
