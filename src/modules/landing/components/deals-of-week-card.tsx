import Link from "next/link"
import { FC } from "react"

interface DealsOfWeekCardProps {}

const DealsOfWeekCard: FC<DealsOfWeekCardProps> = () => {
  return (
    <div className='w-full h-full bg-gradient-to-br from-pink-100 to-purple-100 rounded-lg p-4 sm:p-6 flex flex-col justify-between min-h-[400px] relative overflow-hidden'>
      {/* Background decorative elements */}
      <div className='absolute top-0 right-0 w-20 h-20 bg-pink-200 rounded-full opacity-50 -translate-y-10 translate-x-10'></div>
      <div className='absolute bottom-0 left-0 w-16 h-16 bg-purple-200 rounded-full opacity-50 translate-y-8 -translate-x-8'></div>

      {/* Offers badge */}
      <div className='bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-md w-fit mb-4'>
        Offers
      </div>

      {/* Main content */}
      <div className='flex-1 flex flex-col justify-center'>
        <h3 className='text-xl sm:text-2xl font-bold text-gray-800 mb-2'>
          Deals
        </h3>
        <h3 className='text-xl sm:text-2xl font-bold text-gray-800 mb-2'>of</h3>
        <h3 className='text-xl sm:text-2xl font-bold text-gray-800 mb-4'>
          the week
        </h3>

        {/* Brand spotlight section */}
        <div className='mt-4'>
          <p className='text-sm text-gray-600 mb-2'>
            Brand spotlight of the day
          </p>
          <div className='flex items-center gap-2'>
            <div className='w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm'>
              <div className='w-6 h-6 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full'></div>
            </div>
            <div className='flex items-center gap-1'>
              {[1, 2, 3, 4, 5].map((star) => (
                <div
                  key={star}
                  className='w-3 h-3 bg-yellow-400 rounded-full'
                ></div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* CTA Button */}
      <Link
        href='/offers'
        className='bg-white text-gray-800 font-medium py-2 px-4 rounded-lg shadow-sm hover:shadow-md transition-shadow text-center text-sm mt-4'
      >
        Shop Now
      </Link>
    </div>
  )
}

export default DealsOfWeekCard
