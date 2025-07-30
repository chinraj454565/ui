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
      <div className='flex items-center justify-between mb-4'>
        <SectionHeading title='Shop by concern' />
        {/* <Link
          href='/concerns'
          className='flex items-center gap-2 font-medium text-gray-600 hover:text-gray-800 transition-colors'
        >
          View all <LuChevronRight />
        </Link> */}
      </div>

      {/* Grid layout for concerns */}
      <div className='grid  grid-cols-2 lg:grid-cols-4 gap-4 mb-4'>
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

      <div className='grid grid-cols-1 gap-4 lg:hidden'>
        <div className='space-y-4'>
          {/* Fifth concern - full width horizontal */}
          <div className='w-full'>
            <ConcernCard
              key={concerns[4].id}
              oreintation='horizontal'
              title={concerns[4].title}
              description={concerns[4].description}
              image={concerns[4].image}
              link={concerns[4].link}
              backgroundColor={concerns[4].bg}
            />
          </div>

          {/* Sixth & Seventh - side by side vertical cards */}
          <div className='grid  grid-cols-2 lg:grid-cols-4 gap-4 mb-4'>
            {concerns.slice(5).map((concern) => (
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
        </div>
      </div>

      {/* Desktop layout (grid) for last 3 concerns */}
      <div className='hidden lg:grid grid-cols-3 gap-4'>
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
