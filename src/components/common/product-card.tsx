import Image from "next/image"
import type { FC } from "react"

interface ProductCardProps {
  title: string
  price: string
  image: string
  subtitle: string
  isNew?: boolean
}

const ProductCard: FC<ProductCardProps> = ({
  title,
  price,
  image,
  subtitle,
  isNew,
}) => {
  return (
    <div className='p-2 relative shadow-lg border transition-transform hover:-translate-y-1 hover:shadow-xl my-5 mx-2 rounded-md'>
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
      <div className='flex flex-col gap-1'>
        <h3 className='text-sm font-bold'>{title}</h3>
        <p className='text-sm text-gray-500'>{subtitle}</p>
        <p className='text-sm font-bold'>{price}</p>
      </div>
    </div>
  )
}

export default ProductCard
