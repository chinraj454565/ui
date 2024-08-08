"use client"
import { useAuthModalStore } from "@/modules/auth/store"
import { Button } from "@mantine/core"
import { useDisclosure } from "@mantine/hooks"
import type { FC } from "react"
import { PiInfoLight, PiPackageThin } from "react-icons/pi"

import { Navigation } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import AddAGiftMessage from "../components/add-a-gift-message"
import BeautyInsiderBenefits from "../components/beauty-insider-benefits"
import CostSummary from "../components/cost-summary"
import RelatedProductCard from "../components/related-product-card"
import StandardCart from "../components/standard-cart"
import FreeReturnsModal from "../models/free-returns-modal"

interface CartTemplateProps {}

const CartTemplate: FC<CartTemplateProps> = () => {
  const { setCurrentView } = useAuthModalStore()
  const [
    freeReturnsModalOpened,
    { close: closeFreeReturnsModal, open: openFreeReturnsModal },
  ] = useDisclosure(false)
  return (
    <>
      <div className='grid xl:grid-cols-[auto_400px] gap-10'>
        <div className='flex flex-col  gap-6 mb-5'>
          <h1 className='md:text-2xl text-xl font-bold'>
            Shipping and Delivery Basket (2)
          </h1>
          <div className='flex flex-col gap-2'>
            <div className='bg-secondary flex items-center justify-between py-3 px-4'>
              <p className='text-sm'>
                Beauty Insiders enjoy <strong>FREE Standard Shipping</strong> on
                all orders.
              </p>
              <Button
                color='black'
                onClick={() => setCurrentView("sign-in-email")}
                radius='xl'
                size='sm'
              >
                Sign In
              </Button>
            </div>
            <div className='bg-secondary flex items-center gap-2 py-3 px-4'>
              <PiPackageThin className='w-6 h-6' />
              <p className='text-sm'>Free returns on all purchases*</p>
              <button onClick={openFreeReturnsModal}>
                <PiInfoLight className='w-6 h-6' />
              </button>
            </div>
          </div>
          <StandardCart />
          <AddAGiftMessage />
        </div>
        <div className='flex flex-col  gap-6 mb-5'>
          <CostSummary />
          <BeautyInsiderBenefits />
        </div>
        <FreeReturnsModal
          opened={freeReturnsModalOpened}
          onClose={closeFreeReturnsModal}
        />
      </div>
      <div>
        <h2 className='md:text-2xl text-xl font-bold'>Add These Under ₹15</h2>
        <div className='mt-3'>
          <Swiper
            modules={[Navigation]}
            navigation
            slidesPerView={"auto"}
            spaceBetween={10}
          >
            {Array.from({ length: 10 }).map((_, index) => (
              <SwiperSlide
                className='md:w-[408px] w-[287px] py-3 px-3'
                key={index}
              >
                <RelatedProductCard />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
        <div className='mt-3'>
          <h2 className='md:text-2xl text-xl  font-bold'>Related Products</h2>
          <div className='mt-3'>
            <Swiper
              modules={[Navigation]}
              navigation
              slidesPerView={"auto"}
              spaceBetween={10}
            >
              {Array.from({ length: 10 }).map((_, index) => (
                <SwiperSlide
                  className='md:w-[408px] w-[287px] py-3 px-3'
                  key={index}
                >
                  <RelatedProductCard />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>
    </>
  )
}

export default CartTemplate
