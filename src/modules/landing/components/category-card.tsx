import { IProductCategory } from "@/modules/types/product"
import Image from "next/image"
import type { FC } from "react"

interface CategoryCardProps {
  category: IProductCategory
}

const CategoryCard: FC<CategoryCardProps> = ({ category }) => {
  return (
    <div className='p-2 h-[120px]  relative shadow-lg border transition-transform hover:-translate-y-1 hover:shadow-xl my-1 mx-1 rounded-md'>
      <p className='text-sm font-medium'>{category?.name}</p>
      {(category?.metadata?.image as string) && (
        <Image
          src={category?.metadata?.image as string}
          alt={category.name}
          width={50}
          className='w-14 absolute bottom-1 right-1 h-14'
          height={50}
        />
      )}
    </div>
  )
}

export default CategoryCard
