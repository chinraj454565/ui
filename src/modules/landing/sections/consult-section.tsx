import React from "react"
import SectionHeading from "../components/section-heading"
import { Button } from "@mantine/core"
import Image from "next/image"

const items = [
  {
    title: "Fix My Routine",
    cta: "Book a 1:1 Consultation",
    description:
      "Let our expert skincare consultants analyse your skin type, goals and budget to recommend what actually works.",
    image: "/images/consult/doctor.png",
  },
  {
    title: "Not Seeing Results?",
    cta: "Take Quiz",
    description:
      "Discover skincare made for you. Take our Smart Skin Analysis Quiz- it cuts through the clutter and recommends only what your skin needs.  You’ll get personalized routine, expert tips, and products that finally deliver.",
    image: "/images/consult/self.png",
  },
]

const ConsultSection = () => {
  return (
    <div className='bg:white md:bg-primaryLight mt-5 sm:mt-10'>
      <div className='container pt-0 sm:pt-5 pb-5  px-0 md:px-4'>
        <SectionHeading
          title='We are here to help you with your skincare'
          className='px-2'
        />
        <div className='grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 bg-primaryLight px-4 md:px-0 py-10 md:py-0'>
          {items.map((item, index) => (
            <div
              key={index}
              className='bg-white h-[300px] p-6 relative rounded-primary '
            >
              <div className='max-w-[400px] flex flex-col h-full overflow-hidden'>
                <h3 className='text-lg font-semibold'>{item.title}</h3>
                <p className='text-gray-500 mt-2'>{item.description}</p>
                <div className='mt-auto '>
                  <Button variant='outline'>{item.cta}</Button>
                </div>
              </div>
              <Image
                className='absolute bottom-0 -right-10 overflow-hidden'
                src={item.image}
                alt={item.title}
                width={400}
                height={400}
                loading='lazy'
                quality={60}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ConsultSection
