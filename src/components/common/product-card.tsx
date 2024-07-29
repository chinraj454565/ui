import Image from "next/image"
import type { FC } from "react"

interface ProductCardProps {
  title: string
  price: string
  image: string
  subtitle: string
  isNew?: boolean
  number?: number
}

const ProductCard: FC<ProductCardProps> = ({
  title,
  price,
  image,
  subtitle,
  isNew,
  number,
}) => {
  return (
    <div className='p-2 overflow-hidden relative shadow-lg border transition-transform hover:-translate-y-1 hover:shadow-xl my-5 mx-2 rounded-md'>
      <Image
        src={image}
        alt={title}
        width={150}
        className='w-full h-full'
        height={300}
      />
      {isNew && (
        <div className='absolute top-2 bg-black uppercase text-white text-[10px] px-2  rounded '>
          New
        </div>
      )}
      {number && (
        <div
          className='absolute top-0 right-0 w-0 h-0
                        border-t-[60px] border-l-[60px]
                        border-t-black border-l-transparent'
        >
          <span
            className='absolute top-[-51px] right-[5px]
                           text-white  font-bold'
          >
            #{number}
          </span>
        </div>
      )}
      <div className='flex flex-col gap-1'>
        <h3 className='text-sm font-bold'>{title}</h3>
        <p className='text-sm text-gray-500'>{subtitle}</p>
        <p className='text-sm font-bold'>{price}</p>
      </div>
    </div>
  )
}

export default ProductCard
