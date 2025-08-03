import { Button, CopyButton } from "@mantine/core"
import Link from "next/link"
import { IoCheckmark, IoCopy } from "react-icons/io5"

export const coupons = [
  {
    id: 1,
    image: "/images/offers/coupon.png",
    guide: (
      <CopyButton value='BB20'>
        {({ copied, copy }) => (
          <Button
            onClick={copy}
            variant='unstyled'
            className='bg-white text-black hover:bg-black  hover:text-white text-xs md:text-sm md:text-base px-1 md:px-2 lg:px-4 transition-colors duration-200 border border-gray-300'
            size='lg'
          >
            <span className='mr-1 md:mr-2 lg:mr-3'>Use Code BB20</span>
            {copied ? <IoCheckmark /> : <IoCopy />}
          </Button>
        )}
      </CopyButton>
    ),
    label: (
      <p className='text-[12px] md:text-[14px] lg:text-[18px]'>
        <span className='text-[14px] sm:text-[16px] md:text-[18px] font-bold'>
          20% Off
        </span>{" "}
        on your first order
      </p>
    ),
  },
  {
    id: 2,
    image: "/images/offers/coupon.png",
    guide: (
      <CopyButton value='SHIPO'>
        {({ copied, copy }) => (
          <Button
            onClick={copy}
            variant='unstyled'
            className='bg-white text-black hover:bg-black hover:text-white text-xs sm:text-sm md:text-base px-1 md:px-2 lg:px-4 transition-colors duration-200 border border-gray-300'
            size='lg'
          >
            <span className='mr-1 md:mr-2 lg:mr-3'>Use Code SHIPO</span>
            {copied ? <IoCheckmark /> : <IoCopy />}
          </Button>
        )}
      </CopyButton>
    ),
    label: (
      <p className='text-[12px] md:text-[14px] lg:text-[18px]'>
        <span className='text-[10px] md:text-[14px] lg:text-[18px] font-bold'>
          Free shipping
        </span>{" "}
        on your first order
      </p>
    ),
  },
  {
    id: 3,
    image: "https://img.icons8.com/?size=96&id=KfXjGW6SP14V&format=png",
    guide: (
      <Button
        component={Link}
        href='/search'
        variant='unstyled'
        className='bg-white text-black hover:bg-black hover:text-white text-xs sm:text-sm md:text-base px-1 md:px-2 lg:px-4 transition-colors duration-200 border border-gray-300'
        size='lg'
      >
        Shop Now
      </Button>
    ),
    label: (
      <p className='text-[12px] md:text-[14px] lg:text-[18px]'>
        <span className='text-[14px] sm:text-[16px] md:text-[18px] font-bold'>
          Free shipping
        </span>{" "}
        on minimum order of ₹1499
      </p>
    ),
  },
]
