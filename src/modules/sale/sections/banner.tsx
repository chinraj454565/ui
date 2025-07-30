import Image from "next/image"

const SaleBanner = () => {
  return (
    <div className='w-full h-[200px] md:h-[350px] lg:h-[467px] transition-all duration-300 rounded-lg container mt-5'>
      <Image
        src='/sale.jpg'
        alt='Sale Banner'
        width={1000}
        height={320}
        className='w-full h-full object-cover rounded-lg'
      />
    </div>
  )
}

export default SaleBanner
