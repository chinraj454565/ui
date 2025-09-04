import React from "react"
import SectionHeading from "../components/section-heading"
import Image from "next/image"

const images = ["/expert.png", "/quiz.png"]

const ConsultSection = () => {
  return (
    <div className='bg:white md:bg-primaryLight mt-5 sm:mt-10'>
      <div className='container pt-0 sm:pt-5 pb-5 px-0 md:px-4'>
        <SectionHeading
          title='We are here to help you with your Skincare Consultation'
          className='px-2'
        />
        <div className='grid grid-cols-1 sm:grid-cols-2 gap-6 mt-4 bg-primaryLight px-4 md:px-0 py-10 md:py-0'>
          {images.map((src, index) => (
            <div
              key={index}
              className='bg-white h-[152px] sm:h-[200px] md:h-[200px] lg:h-[323px] relative rounded-primary overflow-hidden'
            >
              <Image
                src={src}
                alt={`consult-${index}`}
                fill
                loading='lazy'
                quality={70}
                // className='object-contain sm:object-cover'
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ConsultSection
