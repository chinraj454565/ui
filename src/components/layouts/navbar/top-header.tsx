"use client"
import Link from "next/link"
import { useState, type FC } from "react"
import { FaTimes } from "react-icons/fa"

interface TopBarProps {}

const TopBar: FC<TopBarProps> = () => {
  const [show, setShow] = useState(true)
  if (!show) return null
  return (
    <div className='bg-primary  relative py-1 w-full md:py-2 text-sm'>
      <div className='w-full px-4 mx-auto max-w-[1560px]'>
        <Link
          href='/search?q=mother-day'
          className='flex justify-center md:justify-between items-center text-white font-semibold gap-4'
        >
          {/* Always shown (mobile and desktop) */}
          <span className='text-center w-full md:w-auto'>
            Free shipping over Rs. 1499 Returns are always on us!
          </span>

          {/* Only shown on desktop */}
          <span className='hidden md:inline'>
            Mother day offers flat 20% off on selected products
          </span>
          <span className='hidden md:inline'>
            Free shipping over Rs. 1499 Returns are always on us!
          </span>
        </Link>
      </div>
      <button
        className='absolute right-5 top-1/2 -translate-y-1/2'
        onClick={() => setShow(!show)}
        aria-label='Close banner'
        
      >
        <FaTimes className='text-white w-5 h-5' />
      </button>
    </div>
  )
}

export default TopBar
