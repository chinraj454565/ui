import Carousel from "@/modules/landing/components/carousel"
import CategoryIntro from "../sections/Intro"
import { LandingSliderClient } from "@/api/clients/LnadingSliderKyClient"
import { FC } from "react"
import TopCategorySection from "../sections/top-categories"

interface CategoryTemplateProps {}

const CategoryTemplate: FC<CategoryTemplateProps> = async () => {
  const landingSliderClient = new LandingSliderClient()
  const { data: sliders } = await landingSliderClient.all()

  return (
    <div>
      <Carousel sliders={sliders || []} />
      <CategoryIntro />
      <TopCategorySection />
    </div>
  )
}

export default CategoryTemplate
