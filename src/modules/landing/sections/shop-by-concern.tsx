"use client"
import Link from "next/link"
import { FC } from "react"
import { LuChevronRight } from "react-icons/lu"
import ConcernCard from "../components/concern-card"
import SectionHeading from "../components/section-heading"
import { concerns } from "../data/concerns"

interface ShopByConcernSectionProps {}

const ShopByConcernSection: FC<ShopByConcernSectionProps> = () => {
  return (
    <div className='container mt-10 mb-4'>
      <div className='flex items-center justify-between mb-6'>
        <SectionHeading title='Shop by concern' />
        <Link
          href='/concerns'
          className='flex items-center gap-2 font-medium text-gray-600 hover:text-gray-800 transition-colors'
        >
          View all <LuChevronRight />
        </Link>
      </div>

      {/* Grid layout for concerns */}
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4'>
        {concerns.slice(0, 4).map((concern) => (
          <ConcernCard
            key={concern.id}
            oreintation='vertical'
            title={concern.title}
            description={concern.description}
            image={concern.image}
            link={concern.link}
            backgroundColor={concern.bg}
          />
        ))}
      </div>

      {/* Second row with remaining concerns */}
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4'>
        {concerns.slice(4).map((concern) => (
          <ConcernCard
            key={concern.id}
            oreintation='horizontal'
            title={concern.title}
            description={concern.description}
            image={concern.image}
            link={concern.link}
            backgroundColor={concern.bg}
          />
        ))}
      </div>
    </div>
  )
}

export default ShopByConcernSection
