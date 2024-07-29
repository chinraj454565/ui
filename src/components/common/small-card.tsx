import Image from "next/image"
import type { FC } from "react"

interface SmallCardProps {
  image: string
  title: string
}

const SmallCard: FC<SmallCardProps> = ({ image, title }) => {
  return (
    <div className='p-2 h-28 overflow-hidden relative shadow-lg border transition-transform hover:-translate-y-1 hover:shadow-xl my-5 mx-2 rounded-md'>
      <Image src={image} alt={title} width={150} className='' height={150} />
    </div>
  )
}

export default SmallCard
