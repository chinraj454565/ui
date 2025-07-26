import Image from "next/image"
import React from "react"

const RewardBannerSection: React.FC = () => {
  return (
    <section className='container w-full bg-[#C0A1E3] rounded-sm md:rounded-xl overflow-hidden px-4 sm:px-6 md:px-10 lg:px-20 py-6 md:py-6 !mt-5'>
      <div className='flex flex-row items-center justify-between gap-4'>
        {/* Left Content */}
        <div className='w-1/2 flex flex-col justify-between text-white min-h-[240px] space-y-3 z-[10]'>
          <div className='space-y-3'>
            <h2 className='mt-0 lg:mt-3 text-base sm:text-lg md:text-2xl lg:text-3xl font-semibold'>
              The Rewards Bazaar Awaits
            </h2>
            <p className='text-xs sm:text-sm'>
              Join, Shop and Earn points and avail discounts on your <br />
              checkout. Here’s how.
            </p>
          </div>

          <div className='mt-auto pt-4'>
            <Image
              src='/images/reward/logo.png'
              alt='BeautyBarn Logo'
              width={140}
              height={40}
              className='filter brightness-0 invert'
            />
          </div>
        </div>

        {/* Right Image */}
        <div className='w-1/2 flex justify-center'>
          <Image
            src='/images/reward/banner.jpg'
            alt='Reward Bazaar'
            width={280}
            height={200}
            className='object-contain scale-[1.9] md:scale-150 lg:scale-120'
          />
        </div>
      </div>
    </section>
  )
}

export default RewardBannerSection
