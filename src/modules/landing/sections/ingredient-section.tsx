"use client"
import { FC, useState } from "react"
import { default as DSwiper } from "swiper"
import IngredientCard from "../components/ingredient-card"
import SectionHeading from "../components/section-heading"
import { ingredients } from "../data/ingredients"

interface IngredientSectionProps {}

const IngredientSection: FC<IngredientSectionProps> = () => {
  const [swiper, setSwiper] = useState<DSwiper | null>(null)
  return (
    <div className='container '>
      <div className='flex items-center  justify-between'>
        <SectionHeading title='Shop by ingredients' />
      </div>
      <div className='grid grid-cols-2 md:grid-cols-4 gap-6 mt-16'>
        {ingredients.map((ingredient, index) => (
          <IngredientCard key={index} {...ingredient} />
        ))}
      </div>
    </div>
  )
}

export default IngredientSection
