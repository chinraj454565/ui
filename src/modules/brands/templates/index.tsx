import OImage from "@/modules/common/components/o-image"
import Link from "next/link"
import type { FC } from "react"
import BrandIntro from "../components/brand-intro"
import FeaturedBrandsSection from "../components/feature-brands"
import Brands from "../components/brands"
import { brandBanners } from "../data/top-banners"
import Carousel from "../sections/carousel"

interface BrandsTemplateProps {}

const BrandsTemplate: FC<BrandsTemplateProps> = async () => {


  return (
    <div className='container'>
      <BrandIntro />
      <Carousel sliders={brandBanners || []} />
      {/* <FeaturedBrandsSection /> */}
      <Brands />
    </div>
  )
}

export default BrandsTemplate
