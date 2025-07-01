import Image from "next/image"
import type { FC } from "react"

interface SmallCardProps {
  image: string
  title: string
}

const SmallCard: FC<SmallCardProps> = ({ image, title }) => {
  return (
    <div className='p-2 h-[120px]  relative shadow-lg border transition-transform hover:-translate-y-1 hover:shadow-xl my-1 mx-1 rounded-md'>
      <p className='text-sm font-medium'>{title}</p>
      <Image
        src={image}
        alt={title}
        width={50}
        className='w-14 object-contain absolute bottom-1 right-1 h-14'
        height={50}
      />
    </div>
  )
}

export default SmallCard
