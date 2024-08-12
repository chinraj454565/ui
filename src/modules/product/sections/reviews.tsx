import {
  ActionIcon,
  Anchor,
  Button,
  Pagination,
  ScrollArea,
} from "@mantine/core"
import Image from "next/image"
import type { FC } from "react"
import { FaChevronDown, FaStar } from "react-icons/fa"
import { IoSearchOutline } from "react-icons/io5"
import { Navigation } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import ReviewProgress from "../components/progress"
import ReviewCard from "../components/review-card"

interface ReviewsProps {}

const Reviews: FC<ReviewsProps> = () => {
  return (
    <>
      <div className='space-y-2 '>
        <h2 className='text-xl font-bold'>Ratings & Reviews</h2>
        <p className='text-blue-500 text-sm'>Write a review</p>
      </div>
      <div className='max-w-4xl mx-auto grid md:grid-cols-2'>
        <div className='md:border-r pr-10'>
          <div>
            <p className='text-sm mb-3'>Summary</p>
            <div className='flex items-center gap-5'>
              <div className='space-y-3 flex-1'>
                <ReviewProgress value={50} label='5' />
                <ReviewProgress value={50} label='4' />
                <ReviewProgress value={50} label='3' />
                <ReviewProgress value={50} label='2' />
                <ReviewProgress value={50} label='1' />
              </div>
              <div className='flex flex-1 md:flex-none justify-center items-center flex-col'>
                <p className='text-2xl flex items-center gap-1 font-bold'>
                  4.5 <FaStar />
                </p>
                <p className='text-sm'>100 reviews</p>
              </div>
            </div>
          </div>
        </div>
        <div className=' items-center p-5 text-xs mt-10 md:mt-0'>
          Product reviews are managed by a third party to verify authenticity
          and compliance with our{" "}
          <Anchor className='text-blue-500 text-xs' href='/'>
            Ratings & Reviews Guidelines
          </Anchor>
        </div>
      </div>
      <div className='mt-10'>
        <div className='text-sm'>Images From Reviews</div>
        <Swiper
          modules={[Navigation]}
          slidesPerView={"auto"}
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
                src={"/review-img.jpeg"}
                alt={`review-image-${index}`}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      <div className='mt-4'>
        <ScrollArea h={60} className='w-full'>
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
        </ScrollArea>
        <div>
          <p className='text-xs font-light'>Viewing 1-6 of 1k reviews</p>
          <div className='divide-y-8 lg:divide-y'>
            <ReviewCard />
            <ReviewCard />
            <ReviewCard />
            <ReviewCard />
            <ReviewCard />
            <ReviewCard />
            <ReviewCard />
            <ReviewCard />
            <ReviewCard />
            <ReviewCard />
          </div>
        </div>

        <Pagination
          className='mt-10 mb-10'
          total={295}
          classNames={{
            control: "!border-none font-bold",
          }}
          color='primary'
        />
      </div>
    </>
  )
}

export default Reviews
