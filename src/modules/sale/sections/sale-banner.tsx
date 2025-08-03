"use client"
import Image from "next/image"
import { useEffect, useState } from "react"

const SaleBannerSection = () => {
  const [timeLeft, setTimeLeft] = useState({
    hours: 0,
    minutes: 0,
    seconds: 0,
  })

  useEffect(() => {
    const offerEndTime = new Date().getTime() + 2 * 60 * 60 * 1000

    const interval = setInterval(() => {
      const now = new Date().getTime()
      const distance = offerEndTime - now

      const hours = Math.floor((distance / (1000 * 60 * 60)) % 24)
      const minutes = Math.floor((distance / (1000 * 60)) % 60)
      const seconds = Math.floor((distance / 1000) % 60)

      setTimeLeft({ hours, minutes, seconds })

      if (distance < 0) {
        clearInterval(interval)
        setTimeLeft({ hours: 0, minutes: 0, seconds: 0 })
      }
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className='bg-[#D71E23] '>
      <div className='container w-full  text-white flex flex-col md:flex-row items-center justify-between px-6 py-6 rounded-lg'>
        {/* Text Content */}
        <div className=' flex flex-col items-start space-y-3  md:w-1/2 '>
          <p className='text-md font-medium'>Offer ends in</p>
          <div className='flex space-x-2 text-4xl font-bold'>
            <span>{String(timeLeft.hours).padStart(2, "0")}</span>
            <span>:</span>
            <span>{String(timeLeft.minutes).padStart(2, "0")}</span>
            <span>:</span>
            <span>{String(timeLeft.seconds).padStart(2, "0")}</span>
          </div>
          <div className='text-sm mt-1 flex space-x-4 text-white/80'>
            <span>Hour</span>
            <span>Minutes</span>
            <span>Second</span>
          </div>
          <p className='text-xl font-semibold mt-4 leading-snug'>
            Up to 50% Off on Skincare, Makeup & More. <br />
            Don’t Miss Out.
          </p>
        </div>

        {/* Sale Image */}
        <div className='w-full md:w-1/2 flex justify-center mt-4 md:mt-0'>
          <Image
            src='/salebanner.jpg'
            alt='Sale Banner'
            width={0}
            height={0}
            sizes='(max-width: 768px) 80vw, 350px'
            className='h-[140px] sm:h-[160px] md:h-[180px] w-auto object-contain'
          />
        </div>
      </div>
    </div>
  )
}

export default SaleBannerSection
