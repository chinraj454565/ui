"use client"
import Link from "next/link"
import { useState, type FC } from "react"
import { FaTimes } from "react-icons/fa"

interface TopHeaderProps {}

const TopHeader: FC<TopHeaderProps> = () => {
  const [show, setShow] = useState(true)
  if (!show) return null
  return (
    <div className='bg-yellow-100 relative py-1 md:py-2  text-sm'>
      <div className='max-w-5xl px-4 mx-auto text-center text-black'>
        <Link href='/search?q=lipstick'>
          <strong>
            Today only: <span className='text-red-500'>50% off</span> select lip
            picks.{" "}
          </strong>
          Celebrate National Lipstick Day with major deals. Terms apply{" "}
          <strong>Shop Now</strong>
        </Link>
        <button
          className='absolute right-5 top-1/2 -translate-y-1/2'
          onClick={() => setShow(!show)}
        >
          <FaTimes className='text-black w-5 h-5' />
        </button>
      </div>
    </div>
  )
}

export default TopHeader
