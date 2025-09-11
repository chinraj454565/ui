import Carousel from "@/modules/landing/components/carousel"
import CategoryIntro from "../sections/Intro"
import { LandingSliderClient } from "@/api/clients/LnadingSliderKyClient"
import { FC } from "react"
import TopCategorySection from "../sections/top-categories"
import TrendingOffersSection from "../sections/trending-offers"
import SkinCareIconsSection from "../sections/skin-care-icons"
import BestSellerProductsSection from "@/modules/landing/sections/best-seller-products"
import BudgetFriendlySection from "../sections/budget-section"
import ShopByConcern from "../sections/shop-by-conserts"
import BrandsToKnow from "../sections/brands-you-know"
import ConsultSection from "../sections/consult-section"
import NotSeeingResults from "../sections/quiz-section"
import {categorySliders} from '../data/sliders'

interface CategoryTemplateProps {}

const CategoryTemplate: FC<CategoryTemplateProps> = async () => {


  return (
    <div className='container'>
      <CategoryIntro />
      <Carousel sliderClassName="w-full aspect-[1240/467]" sliders={categorySliders || []} />
      <TopCategorySection />
      <TrendingOffersSection />
      <SkinCareIconsSection />
      <NotSeeingResults />
      <BestSellerProductsSection disabled='disable' />
      <BudgetFriendlySection />
      <ShopByConcern />
      <BrandsToKnow />
      <ConsultSection />
    </div>
  )
}

export default CategoryTemplate
