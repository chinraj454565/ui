import Image from "next/image"
import { FC } from "react"
import SectionHeading from "../components/section-heading"

const mustHave = [
  {
    id: 1,
    image: "/images/must-have/mh-1.png",
    title: "Vitamin C Serum",
    description: "Boosts collagen & smooths fine lines.",
  },
  {
    id: 2,
    image: "/images/must-have/mh-2.png",
    title: "Vitamin C Serum",
    description: "Boosts collagen & smooths fine lines.",
  },
  {
    id: 3,
    image: "/images/must-have/mh-3.png",
    title: "Vitamin C Serum",
    description: "Boosts collagen & smooths fine lines.",
  },
]

interface MustHaveSectionProps {}

const MustHaveSection: FC<MustHaveSectionProps> = () => {
  return (
    <div className='container mt-4 md:mt-10'>
      <div className='flex items-center justify-between'>
        <SectionHeading title={"Korea's Most Popular"} />
      </div>

      <div className='md:grid md:grid-cols-3 gap-6 lg:gap-8 mt-3'>
        {mustHave.map((item) => (
          <Image
            key={item.id}
            src={item.image}
            alt={item.title}
            width={1000}
            height={1000}
            loading='lazy'
            quality={60}
            className='w-full h-full object-cover rounded-lg mb-5 md:mb-0'
          />
        ))}
      </div>
    </div>
  )
}

export default MustHaveSection
