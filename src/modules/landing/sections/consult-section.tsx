import React from "react"
import SectionHeading from "../components/section-heading"
import { Button } from "@mantine/core"
import Image from "next/image"

const items = [
  {
    title: "Consult Doctor",
    cta: "Consult Now",
    description:
      "Get a free 1:1 consultation with our skincare experts.Share your skin concerns, and they’ll recommend the best solutions tailored to your needs.",
    image: "/images/consult/doctor.png",
  },
  {
    title: "Self Diagnostics",
    cta: "Start",
    description:
      "Share your skin concerns with us through a short questionnaire, and we’ll guide you to the best products.",
    image: "/images/consult/self.png",
  },
]

const ConsultSection = () => {
  return (
    <div className='bg-primaryLight'>
      <div className='container py-5 pt-8'>
        <SectionHeading title='We are here to help you with your skincare' />
        <div className='grid grid-cols-1 md:grid-cols-2 gap-4 mt-4'>
          {items.map((item, index) => (
            <div
              key={index}
              className='bg-white h-[300px] p-6 relative rounded'
            >
              <div className='max-w-[400px] flex flex-col h-full'>
                <h3 className='text-lg font-semibold'>{item.title}</h3>
                <p className='text-gray-500 mt-2'>{item.description}</p>
                <div className='mt-auto '>
                  <Button variant='outline'>{item.cta}</Button>
                </div>
              </div>
              <Image
                className='absolute bottom-0 -right-10'
                src={item.image}
                alt={item.title}
                width={400}
                height={400}
              />
            </div>
          ))}
        </div>
      </div>
      s
    </div>
  )
}

export default ConsultSection
