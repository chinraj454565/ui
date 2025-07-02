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
        "ingredient-card rounded-lg flex items-center relative justify-between shadow p-5",
        className
      )}
    >
      <div className='max-w-[60%]'>
        <p className='text-xl font-bold'>{name}</p>
        <p className='text-sm font-medium'>{description}</p>
      </div>
      <Image
        src={image}
        alt={name}
        width={150}
        height={150}
        className='w-[150px] absolute right-0 -top-[60px] h-[150px] object-contain'
      />
    </div>
  )
}

export default IngredientCard
