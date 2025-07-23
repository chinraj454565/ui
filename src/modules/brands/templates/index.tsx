import OImage from "@/modules/common/components/o-image"
import Link from "next/link"
import type { FC } from "react"
import { LandingSliderClient } from "@/api/clients/LnadingSliderKyClient"
import Carousel from "@/modules/landing/components/carousel"
import BrandIntro from "../components/brand-intro"
import FeaturedBrandsSection from "../components/feature-brands"
import Brands from "../components/brands"

interface BrandsTemplateProps {}

const BrandsTemplate: FC<BrandsTemplateProps> = async () => {
  const landingSliderClient = new LandingSliderClient()
  const { data: sliders } = await landingSliderClient.all()

  return (
    <div className='container'>
      <BrandIntro />
      <Carousel sliders={sliders || []} />
      {/* <FeaturedBrandsSection /> */}
      <Brands />
    </div>
  )
}

export default BrandsTemplate
