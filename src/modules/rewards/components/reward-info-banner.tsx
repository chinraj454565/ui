"use client"

import { useAuthModalStore } from "@/modules/auth/store"
import Image from "next/image"
import Link from "next/link"
import React from "react"

const RewardInfoBanner: React.FC = () => {
  const { setCurrentView } = useAuthModalStore()

  return (
    <section className='bg-[#23748F]'>
      <div className='container flex  md:flex-row items-center justify-between gap-6 px-2 md:px-10 py-2 md:py-0'>
        {/* Text Section */}
        <div className='flex w-1/2 md:w-1/3  max-w-[300px] max-h-[300px]'>
          <Image
            src='/images/reward/trophy.png'
            alt='Reward Trophy'
            width={100}
            height={300}
            className='w-full h-auto object-contain'
          />
        </div>

        <div className='w-1/2 md:w-2/3  text-white  text-center md:text-left'>
          <h2 className='text-md sm:text-3xl font-semibold mb-4'>
            More than just points
          </h2>
          <p className='text-xs md:text-base mb-6 leading-relaxed'>
            Our rewards program is designed to enhance your experience with us.
            It is about building a community, offering exclusive benefits, and
            showing our appreciation for your loyalty. We believe in rewarding
            our customers for every interaction, making every purchase more
            valuable.
          </p>
          <div
            onClick={() => setCurrentView("sign-in-email")}
            className='bg-white text-[#992B2B] px-5 py-2 rounded-md font-medium inline-block cursor-pointer hover:bg-primary hover:text-white'
          >
            Login
          </div>
        </div>

        {/* Trophy Image */}
      </div>
    </section>
  )
}

export default RewardInfoBanner
