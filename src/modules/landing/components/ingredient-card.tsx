import { cn } from "@/libs/cn"
import Image from "next/image"
import { FC } from "react"

interface IngredientCardProps {
  id: number
  name: string
  description: string
  image: string
  className: string
}

const IngredientCard: FC<IngredientCardProps> = ({
  id,
  name,
  description,
  image,
  className,
}) => {
  return (
    <div
      className={cn(
        "ingredient-card rounded-lg flex items-center relative justify-between shadow p-2 md:p-3 lg:p-5  lg:mt-0",
        className
      )}
    >
      <div className='max-w-[60%]'>
        <p className='text-xs md:text-xl text:sm font-bold'>{name}</p>
        <p className='text-[8px] md:text-sm font-medium'>{description}</p>
      </div>
      <Image
        src={image}
        alt={name}
        width={150}
        height={150}
        loading='lazy'
        quality={60}
        className='w-[90px] lg:w-[150px] lg:h-[150px] absolute right-0 -top-[30px] lg:-top-[60px] h-[90px] md:w-[120px] md:h-[120px] object-contain'
      />
    </div>
  )
}

export default IngredientCard
