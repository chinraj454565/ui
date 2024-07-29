import Link from "next/link"
import type { FC } from "react"

interface TopHeaderProps {}

const TopHeader: FC<TopHeaderProps> = () => {
  return (
    <div className='bg-yellow-100 py-3 text-sm'>
      <div className='max-w-5xl mx-auto text-center'>
        <Link href='/'>
          <strong>
            Today only: <span className='text-red-500'>50% off</span> select lip
            picks.{" "}
          </strong>
          Celebrate National Lipstick Day with major deals. Terms apply{" "}
          <strong>Shop Now</strong>
        </Link>
      </div>
    </div>
  )
}

export default TopHeader
