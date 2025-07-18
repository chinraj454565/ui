import Image from "next/image"
import { FaGift, FaCheck } from "react-icons/fa"
import { TbFlagDiscount } from "react-icons/tb"

const RewardProgressMinimal = () => {
  return (
    <div className='border border-borderPrimary rounded-lg p-4 bg-white  w-full mx-auto '>
      <div className='flex items-center justify-between w-[90%] m-auto'>
        {/* Step 1 - Completed */}

        <div className='relative flex-1 flex flex-col items-center text-center '>
          <div className='relative z-10'>
            <div
              className='w-10 h-10 flex items-center justify-center rounded-full text-white text-lg shadow-md'
              style={{ backgroundColor: "#DA708A" }}
            >
              <FaGift />
            </div>
            <div className='absolute -top-1 -right-1  rounded-full'>
              <Image
                src='/images/svg/ok.svg'
                alt='ok icon'
                width={16}
                height={16}
              />
            </div>
          </div>
          <p className='mt-2 text-sm font-medium text-gray-800'>
            Shop for ₹1450
          </p>
          <p className='text-xs text-gray-400'>1 Free gift</p>

          {/* Progress bar to next */}
          <div
            className='absolute top-5 left-1/2 w-full h-1 z-0 -translate-x-1/2'
            style={{ backgroundColor: "#E69DAFA6" }}
          ></div>
        </div>

        {/* Step 2 - Active */}
        <div className='relative flex-1 flex flex-col items-center text-center'>
          <div
            className='relative z-10 w-10 h-10 flex items-center justify-center rounded-full border  bg-white text-[#DA708A] text-lg'
            style={{
              boxShadow: "0px 1px 17px 3px rgba(218, 112, 138, 0.7)",
            }}
          >
            <FaGift />
          </div>

          <p className='mt-2 text-sm font-medium text-gray-800'>
            Shop for ₹2500
          </p>
          <p className='text-xs text-gray-400'>2 Free gift</p>

          {/* Progress bar to next */}
          <div className='absolute top-5 left-1/2 w-full h-1 bg-gray-200 z-0 -translate-x-1/2'></div>
        </div>

        {/* Step 3 - Upcoming */}
        <div className='flex-1 flex flex-col items-center text-center relative'>
          <div className='z-10 w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 text-gray-400 text-lg'>
            <TbFlagDiscount />
          </div>
          <p className='mt-2 text-sm font-medium text-gray-800'>
            Shop for ₹4000
          </p>
          <p className='text-xs text-gray-400'>25% Discount</p>
          <div className='absolute top-5 left-1/2 w-full  h-1 bg-gray-200 z-0 -translate-x-1/2 m-auto'></div>
        </div>
      </div>
    </div>
  )
}

export default RewardProgressMinimal
