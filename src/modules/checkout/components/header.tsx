import Image from "next/image"
import Link from "next/link"
import type { FC } from "react"

interface CheckoutHeaderProps {}

const CheckoutHeader: FC<CheckoutHeaderProps> = () => {
  return (
    <div className='h-[92px] shadow-card flex items-center justify-center'>
      <Link href='/'>
        <Image
          src='/logo.png'
          alt='logo'
          width={250}
          quality={100}
          className='object-contain h-[30px] md:h-[40px] lg:h-[60px]'
          height={100}
        />
      </Link>
    </div>
  )
}

export default CheckoutHeader
